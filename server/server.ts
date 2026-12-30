import { yoga } from './yoga'
import { defineServerEntry } from "nitro";

export default defineServerEntry({
  fetch: yoga.fetch,
});
