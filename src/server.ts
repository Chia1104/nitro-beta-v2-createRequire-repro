import { Hono } from "hono";
import { foo } from "@acme/foo";

const app = new Hono();

app.get("/", (c) => {
  return c.json({ message: "Hello World!", foo });
});

export default {
  port: 3000,
  fetch: app.fetch,
};
