import mongoose from "mongoose";
import request from "supertest";
import app from "../src/app";

const MONGO_URI = process.env.MONGO_URI || "";

beforeAll(async () => {
  if (!MONGO_URI) throw new Error("MONGO_URI not set");

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(MONGO_URI, {
      dbName: "test",
      autoIndex: true,
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    try {
      await mongoose.connection.db.dropCollection("users");
    } catch (err) {
    }
    await mongoose.connection.close();
  }
});

describe("User CRUD API", () => {
  it("POST /api/users → cria usuário", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ name: "Teste", email: "teste@teste.com" });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Teste");
  });

  it("GET /api/users → lista usuários", async () => {
    const res = await request(app).get("/api/users");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("GET /api/users/:id → retorna usuário", async () => {
    const user = await mongoose.connection.db.collection("users").findOne({});
    const res = await request(app).get(`/api/users/${user._id}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(user._id.toString());
  });

  it("PUT /api/users/:id → atualiza usuário", async () => {
    const user = await mongoose.connection.db.collection("users").findOne({});
    const res = await request(app)
      .put(`/api/users/${user._id}`)
      .send({ name: "Atualizado" });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Atualizado");
  });

  it("DELETE /api/users/:id → remove usuário", async () => {
    const user = await mongoose.connection.db.collection("users").findOne({});
    const res = await request(app).delete(`/api/users/${user._id}`);
    expect(res.status).toBe(204);
  });
});
