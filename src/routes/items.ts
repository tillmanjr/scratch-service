import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { ItemCreate, Item } from "../schemas/item.js";
import { z } from "zod";
import { db } from "../db.js";

async function listItems() {
  return db.item.findMany();
}
async function createItem(input: { name: string }) {
  return db.item.create({ data: input });
}

const itemsRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/",
    { schema: { response: { 200: z.array(Item) } } },
    async () => listItems()
  );

  app.post(
    "/",
    { schema: { body: ItemCreate, response: { 201: Item } } },
    async (req, reply) => {
      const created = await createItem(req.body);
      reply.code(201);
      return created;
    }
  );
};

export default itemsRoutes;
