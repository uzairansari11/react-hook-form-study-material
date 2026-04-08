import { z } from "zod"

// ─── Step 1: Personal Information ───────────────────────────────────────────
export const step1Schema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "Max 50 characters"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Max 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Enter a valid phone number")
    .optional()
    .or(z.literal("")),
  dateOfBirth: z.date({ required_error: "Date of birth is required" }),
  gender: z.enum(["male", "female", "non-binary", "prefer-not-to-say"], {
    errorMap: () => ({ message: "Please select a gender" }),
  }),
  nationality: z.string().min(1, "Nationality is required"),
})

// ─── Step 2: Address ─────────────────────────────────────────────────────────
export const step2Schema = z.object({
  streetAddress: z.string().min(5, "Street address is required (min 5 chars)"),
  apartment: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State/Province is required"),
  zipCode: z
    .string()
    .regex(/^[A-Z0-9]{3,10}(-[A-Z0-9]{3,4})?$/i, "Enter a valid postal code"),
  country: z.string().min(1, "Country is required"),
  isBillingAddressSame: z.boolean().default(true),
})

// ─── Step 3: Professional ────────────────────────────────────────────────────
export const step3Schema = z.object({
  jobTitle: z.string().min(2, "Job title is required"),
  company: z.string().optional(),
  industry: z.string().min(1, "Industry is required"),
  yearsExperience: z.coerce
    .number()
    .int()
    .min(0, "Cannot be negative")
    .max(50, "Max 50 years"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  educationLevel: z.enum(
    ["high-school", "associate", "bachelor", "master", "doctorate", "other"],
    { errorMap: () => ({ message: "Please select education level" }) }
  ),
  salaryRange: z.array(z.number()).length(2),
  remoteWork: z.boolean().default(false),
  willingToRelocate: z.boolean().default(false),
})

// ─── Step 4: Preferences ─────────────────────────────────────────────────────
export const step4Schema = z.object({
  theme: z.enum(["light", "dark", "system"]).default("system"),
  language: z.enum(["en", "es", "fr", "de", "ar", "zh"]).default("en"),
  newsletterFrequency: z.enum(["daily", "weekly", "monthly", "never"]).default("weekly"),
  notifications: z.object({
    email: z.boolean().default(true),
    push: z.boolean().default(false),
    sms: z.boolean().default(false),
    marketing: z.boolean().default(false),
  }),
  privacySettings: z.object({
    profilePublic: z.boolean().default(true),
    showEmail: z.boolean().default(false),
    showPhone: z.boolean().default(false),
  }),
  startDate: z.date().optional(),
  interviewDateRange: z
    .object({
      from: z.date().optional(),
      to: z.date().optional(),
    })
    .optional(),
})

// ─── Step 5: Review & Submit ─────────────────────────────────────────────────
export const step5Schema = z.object({
  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms and conditions" }),
  }),
  agreeToPrivacy: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the privacy policy" }),
  }),
  electronicSignature: z
    .string()
    .min(2, "Please enter your signature")
    .max(100),
})

// ─── Full schema (union of all steps) ────────────────────────────────────────
export const fullSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)

// Step schemas array for easy access
export const STEP_SCHEMAS = [step1Schema, step2Schema, step3Schema, step4Schema, step5Schema]

export const STEP_TITLES = [
  "Personal Info",
  "Address",
  "Professional",
  "Preferences",
  "Review & Submit",
]
