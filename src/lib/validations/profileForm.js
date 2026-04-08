import { z } from "zod"

// Skills enum for autocomplete
export const SKILL_OPTIONS = [
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "nodejs", label: "Node.js" },
  { value: "python", label: "Python" },
  { value: "graphql", label: "GraphQL" },
  { value: "docker", label: "Docker" },
  { value: "kubernetes", label: "Kubernetes" },
  { value: "aws", label: "AWS" },
  { value: "figma", label: "Figma" },
  { value: "tailwind", label: "Tailwind CSS" },
]

export const COUNTRY_OPTIONS = [
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
  { value: "in", label: "India" },
  { value: "br", label: "Brazil" },
  { value: "pk", label: "Pakistan" },
]

export const profileSchema = z.object({
  // Personal Information
  firstName: z.string().min(2, "Min 2 characters").max(50),
  lastName: z.string().min(2, "Min 2 characters").max(50),
  bio: z.string().max(300, "Bio cannot exceed 300 characters").optional(),
  birthDate: z.date({ required_error: "Birth date is required" }),
  gender: z.enum(["male", "female", "non-binary", "prefer-not-to-say"]),

  // Contact
  email: z.string().email(),
  phone: z.string().optional(),
  website: z.string().url("Enter a valid URL (include https://)").optional().or(z.literal("")),

  // Location
  country: z.string().min(1, "Please select a country"),
  city: z.string().min(2, "City is required"),

  // Professional
  jobTitle: z.string().min(2, "Job title is required"),
  company: z.string().optional(),
  yearsExperience: z.number().min(0).max(50),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  remoteWork: z.boolean().default(false),

  // Preferences
  theme: z.enum(["light", "dark", "system"]).default("system"),
  language: z.enum(["en", "es", "fr", "de", "ar", "zh"]).default("en"),
  timezone: z.string().min(1, "Timezone is required"),
  notifications: z.object({
    email: z.boolean().default(true),
    push: z.boolean().default(false),
    sms: z.boolean().default(false),
  }),
  availableForHire: z.boolean().default(false),
})
