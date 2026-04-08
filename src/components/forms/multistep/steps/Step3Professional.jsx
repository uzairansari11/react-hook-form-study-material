"use client"

import {
  RHFInput,
  RHFSelect,
  RHFMultiSelect,
  RHFSlider,
  RHFSwitch,
} from "@/components/rhf"
import { SectionCard } from "@/components/layout/PageWrapper"
import { Briefcase, Building2 } from "lucide-react"

const INDUSTRY_OPTIONS = [
  { value: "tech", label: "Technology & Software" },
  { value: "finance", label: "Finance & Banking" },
  { value: "healthcare", label: "Healthcare & Medical" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail & E-commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "media", label: "Media & Entertainment" },
  { value: "consulting", label: "Consulting" },
  { value: "government", label: "Government" },
  { value: "nonprofit", label: "Non-profit" },
  { value: "other", label: "Other" },
]

const EDUCATION_OPTIONS = [
  { value: "high-school", label: "High School Diploma" },
  { value: "associate", label: "Associate's Degree" },
  { value: "bachelor", label: "Bachelor's Degree" },
  { value: "master", label: "Master's Degree" },
  { value: "doctorate", label: "Doctorate (PhD)" },
  { value: "other", label: "Other / Self-taught" },
]

const SKILL_OPTIONS = [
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
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mongodb", label: "MongoDB" },
  { value: "rust", label: "Rust" },
  { value: "go", label: "Go" },
]

export function Step3Professional() {
  return (
    <div className="space-y-6">
      <SectionCard title="Current Role" description="Your job title, company, and industry.">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFInput
            name="jobTitle"
            label="Job Title"
            placeholder="Senior Software Engineer"
            required
            startAdornment={<Briefcase className="h-4 w-4" />}
          />
          <RHFInput
            name="company"
            label="Company"
            placeholder="Acme Corp (optional)"
            startAdornment={<Building2 className="h-4 w-4" />}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <RHFSelect
            name="industry"
            label="Industry"
            options={INDUSTRY_OPTIONS}
            placeholder="Select industry"
            required
          />
          <RHFSelect
            name="educationLevel"
            label="Highest Education"
            options={EDUCATION_OPTIONS}
            placeholder="Select education level"
            required
          />
        </div>

        <div className="mt-4">
          <RHFInput
            name="yearsExperience"
            label="Years of Experience"
            type="number"
            placeholder="5"
            helperText="Total years working in your field"
            required
          />
        </div>
      </SectionCard>

      <SectionCard title="Skills" description="Select your technical skills (up to 8).">
        <RHFMultiSelect
          name="skills"
          label="Skills"
          options={SKILL_OPTIONS}
          placeholder="Add your skills..."
          max={8}
          required
          helperText="Select technologies and tools you work with"
        />
      </SectionCard>

      <SectionCard title="Compensation & Work Style">
        <div className="space-y-6">
          <RHFSlider
            name="salaryRange"
            label="Expected Salary Range"
            min={30000}
            max={300000}
            step={5000}
            range
            prefix="$"
            helperText="Drag both handles to set your range"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <RHFSwitch
              name="remoteWork"
              label="Open to Remote Work"
              helperText="Work from any location"
            />
            <RHFSwitch
              name="willingToRelocate"
              label="Willing to Relocate"
              helperText="Can move to another city/country"
            />
          </div>
        </div>
      </SectionCard>
    </div>
  )
}
