import Fastify from "fastify";
import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";

export async function buildApp() {
  const app = Fastify({ logger: true });
  await app.register(cors, { origin: false });
  await app.register(swagger, { openapi: { info: { title: "Keenetic NetCraze API", version: "0.1.0" } } });
  await app.register(swaggerUI, { routePrefix: "/docs" });

  app.addHook("onRequest", async (request, reply) => {
    if (request.url.startsWith("/health") || request.url.startsWith("/docs") || request.url.startsWith("/documentation")) return;
    const expected = process.env.API_KEY;
    if (!expected || request.headers["x-api-key"] !== expected) {
      return reply.code(401).send({ error: "unauthorized" });
    }
  });

  app.get("/health", async () => ({ status: "ok", service: "keenetic-netcraze-api" }));
  app.get("/api", async () => ({ name: "Keenetic NetCraze API", version: "0.1.0" }));
  return app;
}
