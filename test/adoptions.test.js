import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";

describe("Adoption Router - Functional Tests", () => {
  it("GET /api/adoptions -> 200 y payload array", async () => {
    const res = await request(app).get("/api/adoptions");
    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("success");
    expect(res.body.payload).to.be.an("array");
  });

  it("POST /api/adoptions -> 201 crea adopción con id 123", async () => {
    const res = await request(app)
      .post("/api/adoptions")
      .send({ user: "UserTest", pet: "PetTest" });

    expect(res.status).to.equal(201);
    expect(res.body.status).to.equal("success");
    expect(res.body.payload).to.have.property("id", "123");
    expect(res.body.payload).to.have.property("status", "pending");
  });

  it("POST /api/adoptions -> 400 si falta data", async () => {
    const res = await request(app).post("/api/adoptions").send({});
    expect(res.status).to.equal(400);
    expect(res.body.status).to.equal("error");
  });

  it("GET /api/adoptions/123 -> 200 (éxito)", async () => {
    const res = await request(app).get("/api/adoptions/123");
    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("success");
    expect(res.body.payload).to.have.property("id", "123");
  });

  it("GET /api/adoptions/999 -> 404 (no existe)", async () => {
    const res = await request(app).get("/api/adoptions/999");
    expect(res.status).to.equal(404);
    expect(res.body.status).to.equal("error");
  });

  it("PUT /api/adoptions/123 -> 200 (actualiza)", async () => {
    const res = await request(app)
      .put("/api/adoptions/123")
      .send({ status: "approved" });

    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("success");
  });

  it("PUT /api/adoptions/999 -> 404 (no existe)", async () => {
    const res = await request(app)
      .put("/api/adoptions/999")
      .send({ status: "approved" });

    expect(res.status).to.equal(404);
  });

  it("DELETE /api/adoptions/123 -> 200 (elimina)", async () => {
    const res = await request(app).delete("/api/adoptions/123");
    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("success");
  });

  it("DELETE /api/adoptions/999 -> 404 (no existe)", async () => {
    const res = await request(app).delete("/api/adoptions/999");
    expect(res.status).to.equal(404);
  });
});

