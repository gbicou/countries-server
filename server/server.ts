import { yoga } from './yoga'
import { defineServerEntry } from "nitro";

const port = Number(process.env.PORT) || 4000

export default defineServerEntry({
  port,
  fetch: yoga.fetch,
});
