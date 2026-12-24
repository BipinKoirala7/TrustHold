import { z } from "zod";

// Dummy origin, so this works on both server and client
const BASE = "http://internal.invalid";

export const returnToSchema = z
  .string()
  .transform((value) => {
    if (!URL.canParse(value, BASE)) return undefined;

    const url = new URL(value, BASE);
    if (url.origin !== BASE || url.pathname.startsWith("//")) return undefined;

    return url.pathname + url.search + url.hash;
  })
  .optional()
  .catch(undefined);
