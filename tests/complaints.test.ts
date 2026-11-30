import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app";

describe("Complaints API", () => {
  describe("POST /api/complaints", () => {
    it("should create a complaint", async () => {
      const response = await request(app)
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
  });

  describe("GET /api/complaints", () => {
    it("should return an empty list when no complaints exist", async () => {
      const response = await request(app)
        .get("/api/complaints");

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual([]);
      expect(response.body.pagination.total).toBe(0);
    });
  });
});