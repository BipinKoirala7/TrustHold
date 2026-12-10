import { z } from "zod";
import { RoleEnum } from "./userSchema";

export const accessTokenClaimSchema = z.object({
  sub: z.string().min(1),
  role: RoleEnum,
  email: z.email(),
  username: z.string(),
  TOKEN_TYPE: z.literal("accessToken"),
  iss: z.string(),
  aud: z.union([z.string(), z.array(z.string())]),
  exp: z.number(),
  iat: z.number().refine((value) => value <= Date.now() / 1000),
});

export type AccessTokenClaims = z.infer<typeof accessTokenClaimSchema>;
