"use client";

import { ImagePlus, Play, Upload, X } from "lucide-react";
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import {
  formatFileSize,
  MAX_MEDIA_FILES,
  MEDIA_ACCEPT,
  type MediaItem,
} from "@/lib/report-issue";
import { cn } from "@/lib/utils";

type MediaUploaderProps = {
  media: MediaItem[];
  errors: string[];
  onAddFiles: (files: File[]) => void;
  onRemove: (id: string) => void;
};

export function MediaUploader({
  media,
  errors,
  onAddFiles,
  onRemove,
}: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length > 0) onAddFiles(files);
    // Reset so the same file can be selected again after removal.
    event.target.value = "";
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(true);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const files = Array.from(event.dataTransfer.files);
    if (files.length > 0) onAddFiles(files);
  };

  return (
    <section aria-labelledby="media-heading" className="flex flex-col gap-3">
      <div>
        <h3 id="media-heading" className="text-sm font-semibold text-ink">
          Photos and video{" "}
          <span className="font-medium text-muted">(optional)</span>
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Drag and drop files, or browse from your device. Previews appear
          below. In this demo, files stay in your browser and are never
          uploaded.
        </p>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition-colors duration-200 sm:py-8",
          dragging
            ? "border-brand bg-brand-soft/70"
            : "border-line-strong bg-ivory/50 hover:border-brand/40 hover:bg-brand-soft/30"
        )}
      >
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl shadow-card transition-colors duration-200",
            dragging ? "bg-brand text-accent" : "bg-surface text-brand"
          )}
        >
          <ImagePlus className="size-5" aria-hidden="true" />
        </span>
        <p className="mt-3 text-sm font-bold text-ink">
          {dragging
            ? "Drop the files to add them"
            : "Drag and drop photos or video here"}
        </p>
        <p className="mt-1 text-xs text-muted">or</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2 inline-flex h-9 items-center gap-2 rounded-xl bg-brand px-4 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-brand-deep active:scale-[0.98]"
        >
          <Upload className="size-4" aria-hidden="true" />
          Browse files
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={MEDIA_ACCEPT}
          multiple
          tabIndex={-1}
          className="sr-only"
          aria-label="Choose photos or video to add"
          onChange={handleInputChange}
        />
        <p className="mt-4 max-w-md text-[11px] leading-relaxed text-muted">
          Images: JPG, PNG, WEBP or GIF up to 5 MB · Video: MP4, WEBM or MOV
          up to 50 MB · Up to {MAX_MEDIA_FILES} files
        </p>
      </div>

      {errors.length > 0 && (
        <ul
          role="alert"
          className="flex flex-col gap-1 rounded-xl border border-danger/20 bg-danger-soft px-3.5 py-3 text-xs font-medium text-danger"
        >
          {errors.map((message, index) => (
            <li key={`${index}-${message}`}>{message}</li>
          ))}
        </ul>
      )}

      {media.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {media.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
            >
              <span className="relative block size-16 shrink-0 overflow-hidden rounded-xl border border-line bg-ivory">
                {item.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={`Preview of ${item.file.name}`}
                    className="size-full object-cover"
                  />
                ) : (
                  <>
                    <video
                      src={item.url}
                      className="size-full object-cover"
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`Preview of ${item.file.name}`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-brand-deep/35 text-white"
                    >
                      <Play className="size-4 fill-current" />
                    </span>
                  </>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold text-ink">
                  {item.file.name}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {item.kind === "image" ? "Image" : "Video"} ·{" "}
                  {formatFileSize(item.file.size)}
                </span>
                <span className="mt-0.5 block text-[11px] text-muted/80">
                  Local preview, not uploaded
                </span>
              </span>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.file.name}`}
                className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-danger/30 hover:bg-danger-soft hover:text-danger"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
