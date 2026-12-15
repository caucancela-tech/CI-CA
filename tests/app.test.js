const request = require("supertest");
const app = require("../src/app");

describe("Inventario Express", () => {
  test("GET /health responde correctamente", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.message).toBe("Sistema de inventario activo");
  });

  test("GET /products devuelve un listado", async () => {
    const res = await request(app).get("/products");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});