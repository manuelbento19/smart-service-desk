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

describe("POST /api/auth/login", () => {
  const user = {
    name: "Test Customer",
    email: "login@example.com",
    password: "SecurePass123",
  };

  it("should login successfully and return an access token", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(user);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
        password: user.password,
      });

    expect(response.status).toBe(200);
    expect(response.body.data.accessToken).toBeDefined();
    expect(response.body.data.tokenType).toBe("Bearer");
    expect(response.body.data.user).toMatchObject({
      email: user.email,
      role: "CUSTOMER",
    });

    expect(response.body.data.user.passwordHash).toBeUndefined();
  });

  it("should reject an incorrect password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(user);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: user.email,
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("should reject an unknown email", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "unknown@example.com",
        password: "SecurePass123",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("should reject invalid login data", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "invalid-email",
        password: "",
      });

    expect(response.status).toBe(422);
  });
});


describe("Protected routes", () => {
  it("should reject requests without an access token", async () => {
    const response = await request(app)
      .get("/api/complaints");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Authentication required");
  });

  it("should reject requests with an invalid token", async () => {
    const response = await request(app)
      .get("/api/complaints")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid or expired token");
  });

  it("should allow requests with a valid access token", async () => {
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

    const { accessToken } = loginResponse.body.data;

    const response = await request(app)
      .get("/api/complaints")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(200);
  });
});
