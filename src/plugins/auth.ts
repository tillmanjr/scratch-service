import fp from "fastify-plugin";
import jwt from "@fastify/jwt";

export default fp(async (app) => {
  await app.register(jwt, {
    secret: process.env.JWT_SECRET ?? "dev-only-change-me",
  });

  app.decorate("authenticate", async function (req: any, reply: any) {
    try {
      await req.jwtVerify();
    } catch {
      reply.code(401).send({ error: "unauthorized" });
    }
  });
});

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (req: any, reply: any) => Promise<void>;
  }
}
