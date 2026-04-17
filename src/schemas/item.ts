import { z } from "zod";

export const ItemCreate = z.object({
  name: z.string().min(1).max(200),
});

export const Item = z.object({
  id: z.number().int(),
  name: z.string(),
});

export type ItemT = z.infer<typeof Item>;
export type ItemCreateT = z.infer<typeof ItemCreate>;
