import z from "zod";

export interface PublicUserDto {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  role: Role;
  authProvider: AuthProvider;
  lastLogin: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserSummaryDto = Omit<
  PublicUserDto,
  "authProvider" | "lastLogin" | "createdAt" | "updatedAt"
>;

export const RoleEnum = z.enum(["TENANT", "LANDLORD", "ADMIN"]);
export type Role = z.infer<typeof RoleEnum>;

export const AuthProviderEnum = z.enum(["LOCAL", "GOOGLE"]);
export type AuthProvider = z.infer<typeof AuthProviderEnum>;

const updateUserSchema = z.object({
  firstName: z.string().trim().min(2, "Please enter your first name"),
  lastName: z.string().trim().min(2, "Please enter your last name"),
  username: z
    .string()
    .trim()
    .min(2, "Please enter a username")
    .regex(
      /^[a-z0-9_]+$/,
      "Username can only contain lowercase letters, numbers and underscores",
    ),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(/^\+[1-9]\d{1,14}$/, "Please enter a valid phone number"),
});

export type UpdateUserDto = z.infer<typeof updateUserSchema>;
