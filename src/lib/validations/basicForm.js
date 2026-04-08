import { z } from "zod"

// ─── Simple Contact Schema ──────────────────────────────────────────────────
export const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name cannot exceed 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Only letters and spaces allowed"),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name cannot exceed 50 characters"),

  email: z.string().email("Please enter a valid email address"),

  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Enter a valid phone number (e.g. +1234567890)")
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message cannot exceed 500 characters"),

  subject: z.enum(["general", "support", "billing", "feedback"], {
    errorMap: () => ({ message: "Please select a subject" }),
  }),

  priority: z.enum(["low", "medium", "high"]).default("low"),

  newsletter: z.boolean().default(false),

  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms and conditions" }),
  }),
})

// ─── Login Schema ───────────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
  rememberMe: z.boolean().default(false),
})

// ─── Registration Schema with Refinements ──────────────────────────────────
export const registrationSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username cannot exceed 20 characters")
      .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(100, "Password too long"),
    confirmPassword: z.string(),
    age: z.coerce
      .number()
      .int("Age must be a whole number")
      .min(13, "You must be at least 13 years old")
      .max(120, "Please enter a valid age"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
