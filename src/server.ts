import Fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { serializerCompiler, validatorCompiler, jsonSchemaTransform, ZodTypeProvider } from "fastify-type-provider-zod";
import healthRoutes from "./routes/health.js";
import itemsRoutes from "./routes/items.js";
import authPlugin from "./plugins/auth.js";

const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

await app.register(swagger, {
  openapi: {
    info: {
      title: "scratch-service",
      description: "Throwaway sandbox API for experimentation",
      version: "0.1.0",
    },
  },
  transform: jsonSchemaTransform,
});
await app.register(swaggerUI, { routePrefix: "/docs" });

await app.register(authPlugin);

await app.register(healthRoutes);
await app.register(itemsRoutes, { prefix: "/items" });

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";

app.listen({ port, host }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
