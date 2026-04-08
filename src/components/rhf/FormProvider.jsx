"use client"

/**
 * FormProvider — wraps React Hook Form's FormProvider to pass the full
 * `methods` object down to every RHF component via context.
 *
 * Why use a custom wrapper?
 *  1. Centralises the <form> element so you never forget it.
 *  2. Lets you inject global error handling (toasts, analytics) once.
 *  3. Optionally strips the <form> so you can embed sub-forms.
 *
 * Usage:
 *   const methods = useForm({ resolver: zodResolver(schema) })
 *
 *   <FormProvider methods={methods} onSubmit={handleSubmit}>
 *     <RHFInput name="email" label="Email" />
 *     <Button type="submit">Send</Button>
 *   </FormProvider>
 */

import { FormProvider as RHFFormProvider } from "react-hook-form"
import { cn } from "@/lib/utils"

export function FormProvider({ children, methods, onSubmit, className, noForm = false }) {
  const handleSubmit = methods.handleSubmit(onSubmit)

  if (noForm) {
    return (
      <RHFFormProvider {...methods}>
        <div className={cn("space-y-6", className)}>{children}</div>
      </RHFFormProvider>
    )
  }

  return (
    <RHFFormProvider {...methods}>
      <form onSubmit={handleSubmit} noValidate className={cn("space-y-6", className)}>
        {children}
      </form>
    </RHFFormProvider>
  )
}
