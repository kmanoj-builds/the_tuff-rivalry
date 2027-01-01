import { z } from "zod";
import { INVITATION_TYPES } from "./invitation.model.js";

export const setupAdminSchema = {
  body: z.object({
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    emailId: z.string().trim().email("Enter a valid email address").toLowerCase(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128),
  }),
};

export const registerSchema = {
  body: z.object({
    inviteCode: z
      .string()
      .trim()
      .min(3, "Invitation code is required")
      .max(40)
      .transform((v) => v.toUpperCase())
      .optional()
      .or(z.literal("")),
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    emailId: z.string().trim().email("Enter a valid email address").toLowerCase(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128),
  }),
};

export const loginSchema = {
  body: z.object({
    emailId: z.string().trim().email("Enter a valid email address").toLowerCase(),
    password: z.string().min(1, "Password is required").max(128),
    rememberMe: z.boolean().optional().default(false),
  }),
};

export const createInvitationSchema = {
  body: z.object({
    code: z
      .string()
      .trim()
      .min(4)
      .max(40)
      .transform((v) => v.toUpperCase())
      .optional(),
    type: z
      .enum([INVITATION_TYPES.SINGLE_USE, INVITATION_TYPES.REUSABLE])
      .default(INVITATION_TYPES.SINGLE_USE),
    maxUses: z.number().int().positive().nullable().optional(),
    expiresInDays: z.number().int().positive().max(365).nullable().optional(),
    note: z.string().trim().max(160).optional().default(""),
  }),
};

export const idParamSchema = (paramName) => ({
  params: z.object({
    [paramName]: z.string().regex(/^[0-9a-fA-F]{24}$/, `Invalid ${paramName}`),
  }),
});
