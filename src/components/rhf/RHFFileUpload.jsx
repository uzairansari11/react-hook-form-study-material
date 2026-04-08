"use client"

/**
 * RHFFileUpload — drag-and-drop file upload integrated with React Hook Form.
 *
 * The field value is: FileList | File[]
 *
 * Usage:
 *   <RHFFileUpload name="avatar" label="Profile Photo" accept="image/*" />
 *   <RHFFileUpload name="documents" label="Documents" multiple accept=".pdf,.doc" maxSizeMB={5} />
 */

import { useRef, useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Upload, X, File as FileIcon, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

function formatBytes(bytes) {
  if (bytes === 0) return "0 B"
  const k = 1024
  const sizes = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function RHFFileUpload({
  name,
  label,
  accept,
  multiple = false,
  maxSizeMB,
  helperText,
  disabled,
  className,
  required,
}) {
  const { control } = useFormContext()
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const maxBytes = maxSizeMB ? maxSizeMB * 1024 * 1024 : undefined

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const files = field.value ? Array.from(field.value) : []

        const handleFiles = (newFiles) => {
          const valid = Array.from(newFiles).filter((f) =>
            maxBytes ? f.size <= maxBytes : true
          )
          field.onChange(multiple ? valid : valid.slice(0, 1))
        }

        const removeFile = (index) => {
          const updated = files.filter((_, i) => i !== index)
          field.onChange(updated.length > 0 ? updated : null)
        }

        return (
          <div className={cn("space-y-2", className)}>
            {label && (
              <Label className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            {/* Drop zone */}
            <div
              onDragEnter={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                handleFiles(e.dataTransfer.files)
              }}
              onClick={() => inputRef.current?.click()}
              className={cn(
                "relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-8 transition-colors",
                "hover:border-primary hover:bg-primary/5",
                isDragging && "border-primary bg-primary/10",
                error && "border-destructive",
                disabled && "cursor-not-allowed opacity-50",
                files.length > 0 && "py-4"
              )}
            >
              <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                className="sr-only"
                onChange={(e) => handleFiles(e.target.files)}
              />

              <Upload className="h-8 w-8 text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm font-medium">
                  Drop files here, or <span className="text-primary">browse</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {accept && `Accepted: ${accept}`}
                  {maxSizeMB && ` • Max ${maxSizeMB}MB`}
                  {multiple ? " • Multiple files allowed" : " • Single file"}
                </p>
              </div>
            </div>

            {/* File list */}
            {files.length > 0 && (
              <ul className="space-y-2">
                {files.map((file, index) => {
                  const isImage = file.type.startsWith("image/")
                  const isOverSize = maxBytes && file.size > maxBytes

                  return (
                    <li
                      key={`${file.name}-${index}`}
                      className={cn(
                        "flex items-center gap-3 rounded-md border bg-muted/30 px-3 py-2",
                        isOverSize && "border-destructive bg-destructive/5"
                      )}
                    >
                      {isImage ? (
                        <ImageIcon className="h-4 w-4 shrink-0 text-blue-500" />
                      ) : (
                        <FileIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{file.name}</p>
                        <p className={cn("text-xs", isOverSize ? "text-destructive" : "text-muted-foreground")}>
                          {formatBytes(file.size)}
                          {isOverSize && ` — exceeds ${maxSizeMB}MB limit`}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 shrink-0"
                        onClick={(e) => { e.stopPropagation(); removeFile(index) }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </li>
                  )
                })}
              </ul>
            )}

            {helperText && !error && (
              <p className="text-sm text-muted-foreground">{helperText}</p>
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive font-medium">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
