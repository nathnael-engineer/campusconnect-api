import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";

test("GET /api/health returns API status", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
});

test("GET /api/services returns the service list", async () => {
  const response = await request(app).get("/api/services");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.ok(Array.isArray(response.body.data));
});

test("POST /api/services rejects an invalid title", async () => {
  const response = await request(app)
    .post("/api/services")
    .send({ title: "Hi", price: 100 });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test("POST /api/services creates a valid service", async () => {
  const response = await request(app)
    .post("/api/services")
    .send({
      title: "Photography",
      description: "Event photography",
      price: 750,
      category: "Creative"
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.data.title, "Photography");
});

test("GET for a missing service returns 404", async () => {
  const response = await request(app).get("/api/services/999999");

  assert.equal(response.status, 404);
});
