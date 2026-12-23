'use client'

import { useRef, useState } from 'react'
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export function ImageUpload({
  value,
  onChange,
  label = 'Upload an image',
  hint = 'PNG or JPG, up to 5 MB',
  className,
  compact = false,
}: {
  value?: string | null
  onChange?: (preview: string | null, file?: File) => void
  label?: string
  hint?: string
  className?: string
  compact?: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(value ?? null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  const applyFile = (file?: File) => {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    setFileName(file.name)
    onChange?.(url, file)
  }

  const clear = () => {
    setPreview(null)
    setFileName(null)
    onChange?.(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => applyFile(e.target.files?.[0])}
      />
      {preview ? (
        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt={fileName ? `Preview of ${fileName}` : 'Uploaded image preview'}
            className={cn('w-full object-cover', compact ? 'h-32' : 'h-44')}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-forest/85 to-transparent p-3">
            <p className="truncate text-xs font-medium text-cream">
              {fileName ?? 'Current image'}
            </p>
            <div className="flex gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="bg-cream/95 text-forest hover:bg-cream"
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </Button>
              <Button
                type="button"
                size="icon-sm"
                variant="destructive"
                aria-label="Remove image"
                onClick={clear}
              >
                <Trash2 />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            applyFile(e.dataTransfer.files?.[0])
          }}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/40 px-4 text-center transition-colors hover:border-forest/40 hover:bg-accent/50',
            compact ? 'py-5' : 'py-8',
            dragging && 'border-forest bg-accent'
          )}
        >
          <span className="flex size-11 items-center justify-center rounded-2xl bg-card text-forest shadow-sm ring-1 ring-border">
            {dragging ? (
              <UploadCloud className="size-5" aria-hidden="true" />
            ) : (
              <ImagePlus className="size-5" aria-hidden="true" />
            )}
          </span>
          <span className="text-sm font-semibold text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">{hint}</span>
        </button>
      )}
    </div>
  )
}
