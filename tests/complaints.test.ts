
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import app from "../src/app";
import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

function createApiClient(token: string) {
  return {
    get: (url: string) =>
      request(app)
        .get(url)
        .set("Authorization", `Bearer ${token}`),

    post: (url: string) =>
      request(app)
        .post(url)
        .set("Authorization", `Bearer ${token}`),

    patch: (url: string) =>
      request(app)
        .patch(url)
        .set("Authorization", `Bearer ${token}`),
  };
}

let api: ReturnType<typeof createApiClient>;
let agentApi: ReturnType<typeof createApiClient>;

beforeEach(async () => {
  const registerResponse = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test Customer",
      email: "customer@example.com",
      password: "Password123",
    });

  expect(registerResponse.status).toBe(201);

  const loginResponse = await request(app)
    .post("/api/auth/login")
    .send({
      email: "customer@example.com",
      password: "Password123",
    });

  expect(loginResponse.status).toBe(200);

  const token = loginResponse.body.data.accessToken;

  api = createApiClient(token);
  await prisma.user.create({
    data: {
      name: "Test Agent",
      email: "agent@example.com",
      passwordHash: await bcrypt.hash("Password123", 12),
      role: "AGENT",
    },
  });

  const agentLogin = await request(app)
    .post("/api/auth/login")
    .send({
      email: "agent@example.com",
      password: "Password123",
    });

  agentApi = createApiClient(agentLogin.body.data.accessToken);
    
});

async function createComplaint(overrides: Record<string, unknown> = {}) {
  const response = await api
    .post("/api/complaints")
    .send({
      customerName: "Test Customer",
      phoneNumber: "923000000",
      subject: "Internet issue",
      description: "Internet service is unavailable.",
      ...overrides,
    });

  expect(response.status).toBe(201);

  return response.body.data;
}

describe("Complaints API", () => {
  describe("POST /api/complaints", () => {
    it("should create a complaint", async () => {
      const response = await api
        .post("/api/complaints")
        .send({
          customerName: "Test Customer",
          phoneNumber: "923000000",
          subject: "Internet unavailable",
          description: "Internet service is unavailable.",
        });

      expect(response.status).toBe(201);

      expect(response.body.data).toMatchObject({
        customerName: "Test Customer",
        phoneNumber: "923000000",
        subject: "Internet unavailable",
        status: "OPEN",
        version: 1,
      });

      expect(response.body.data.id).toBeDefined();
    });

    it("should reject a complaint with missing required fields", async () => {
      const response = await api
        .post("/api/complaints")
        .send({
          customerName: "Test Customer",
        });

      expect(response.status).toBe(422);
    });

    it("should reject an empty request body", async () => {
      const response = await api
        .post("/api/complaints")
        .send({});

      expect(response.status).toBe(422);
    });
  });

  describe("GET /api/complaints", () => {
    it("should return an empty list when no complaints exist", async () => {
      const response = await api.get("/api/complaints");

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([]);
      expect(response.body.pagination.total).toBe(0);
    });

    it("should return 404 when complaint does not exist", async () => {
      const response = await api.get(
        "/api/complaints/00000000-0000-4000-8000-000000000000"
      );

      expect(response.status).toBe(404);
    });
  });

  describe("GET /api/complaints - pagination", () => {
    it("should return the requested page of complaints", async () => {
      await createComplaint();
      await createComplaint({ phoneNumber: "923111111" });
      await createComplaint({ phoneNumber: "923222222" });

      const response = await api.get(
        "/api/complaints?page=1&limit=2"
      );

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.pagination.total).toBe(3);
      expect(response.body.pagination.page).toBe(1);
    });
  });

  describe("GET /api/complaints - sorting", () => {
    it("should sort complaints in ascending and descending order", async () => {
      await createComplaint();

      await new Promise((resolve) => setTimeout(resolve, 20));

      await createComplaint({
        phoneNumber: "923111111",
      });

      const ascendingResponse = await api.get(
        "/api/complaints?sort=asc"
      );

      const descendingResponse = await api.get(
        "/api/complaints?sort=desc"
      );

      expect(ascendingResponse.status).toBe(200);
      expect(descendingResponse.status).toBe(200);

      const ascendingDates = ascendingResponse.body.data.map(
        (complaint: { createdAt: string }) =>
          new Date(complaint.createdAt).getTime()
      );

      const descendingDates = descendingResponse.body.data.map(
        (complaint: { createdAt: string }) =>
          new Date(complaint.createdAt).getTime()
      );

      expect(ascendingDates[0]).toBeLessThanOrEqual(
        ascendingDates[1]
      );

      expect(descendingDates[0]).toBeGreaterThanOrEqual(
        descendingDates[1]
      );
    });
  });

  describe("PATCH /api/complaints/:id/status - business rules", () => {
    it("should reject an invalid status transition", async () => {
      const complaint = await createComplaint();

      const response = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "RESOLVED",
          version: 1,
        });

      expect(response.status).toBe(422);
    });

    it("should not allow a closed complaint to be reopened", async () => {
      const complaint = await createComplaint();

      const closeResponse = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "CLOSED",
          version: 1,
        });

      expect(closeResponse.status).toBe(200);

      const reopenResponse = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "IN_PROGRESS",
          version: 2,
        });

      expect(reopenResponse.status).toBe(422);
    });

    it("should allow a valid status transition and increment version", async () => {
      const complaint = await createComplaint();

      const response = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "IN_PROGRESS",
          version: 1,
        });

      expect(response.status).toBe(200);

      expect(response.body.data).toMatchObject({
        id: complaint.id,
        status: "IN_PROGRESS",
        version: 2,
      });
    });
  });

  describe("PATCH /api/complaints/:id/status - optimistic locking", () => {
    it("should reject an update with a stale version", async () => {
      const complaint = await createComplaint();

      const firstResponse = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "IN_PROGRESS",
          version: 1,
        });

      expect(firstResponse.status).toBe(200);
      expect(firstResponse.body.data.version).toBe(2);

      const secondResponse = await agentApi
        .patch(`/api/complaints/${complaint.id}/status`)
        .send({
          status: "CLOSED",
          version: 1,
        });

      expect(secondResponse.status).toBe(409);
    });

    it("should allow only one concurrent update with the same version", async () => {
      const complaint = await createComplaint();

      const [firstResponse, secondResponse] = await Promise.all([
        agentApi
          .patch(`/api/complaints/${complaint.id}/status`)
          .send({
            status: "IN_PROGRESS",
            version: 1,
          }),

        agentApi
          .patch(`/api/complaints/${complaint.id}/status`)
          .send({
            status: "CLOSED",
            version: 1,
          }),
      ]);

      const statuses = [
        firstResponse.status,
        secondResponse.status,
      ].sort();

      expect(statuses).toEqual([200, 409]);

      const finalResponse = await agentApi.get(
        `/api/complaints/${complaint.id}`
      );

      expect(finalResponse.status).toBe(200);

      expect(["IN_PROGRESS", "CLOSED"]).toContain(
        finalResponse.body.data.status
      );

      expect(finalResponse.body.data.version).toBe(2);
    });
  });

  describe("Security", () => {
    it("should include security headers in responses", async () => {
      const response = await request(app).get("/health");

      expect(response.status).toBe(200);
      expect(response.headers["x-content-type-options"]).toBe("nosniff");
      expect(response.headers["x-frame-options"]).toBeDefined();
    });
  });
});
