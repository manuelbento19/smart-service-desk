import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app";

describe("POST /api/auth/register", () => {
  const validUser = {
    name: "Test Customer",
    email: "customer@example.com",
    password: "SecurePass123",
  };

  it("should register a customer successfully", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(response.status).toBe(201);

    expect(response.body.data).toMatchObject({
      name: validUser.name,
      email: validUser.email,
      role: "CUSTOMER",
    });

    expect(response.body.data.passwordHash).toBeUndefined();
  });

  it("should reject an already registered email", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(validUser);

    const response = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(response.status).toBe(409);
  });

  it("should reject invalid email", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        ...validUser,
        email: "invalid-email",
      });

    expect(response.status).toBe(422);
  });

  it("should always register customers regardless of submitted role", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        ...validUser,
        email: "another@example.com",
        role: "AGENT",
      });

    expect(response.status).toBe(201);
    expect(response.body.data.role).toBe("CUSTOMER");
  });
});