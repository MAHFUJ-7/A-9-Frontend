"use client";

import { useRef, useState } from "react";
import { ImagePlus, Link2, Loader2, X } from "lucide-react";
import { toast } from "sonner";

/**
 * imgbb-backed image picker with a URL fallback.
 *
 * `variant="avatar"` renders a compact square preview for profile photos;
 * the default variant is the wide 16:9 equipment preview.
 */
export default function ImageUploader({
  value,
  onChange,
  label = "Equipment photo",
  variant = "default",
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [urlValue, setUrlValue] = useState("");
  const isAvatar = variant === "avatar";

  const upload = async (file) => {
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
    if (!key) {
      toast.info("Set NEXT_PUBLIC_IMGBB_API_KEY to upload files, or paste an image URL.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Image must be smaller than 8 MB.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error?.message || "Upload failed");
      }
      onChange(data.data.display_url || data.data.url);
      toast.success("Image uploaded.");
    } catch (error) {
      toast.error(error.message || "Could not upload the image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const applyUrl = () => {
    const trimmed = urlValue.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed)) {
      toast.error("Image URL must start with http:// or https://");
      return;
    }
    onChange(trimmed);
    setUrlValue("");
  };

  const fileInput = (
    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      className="hidden"
      onChange={(event) => {
        const file = event.target.files?.[0];
        if (file) upload(file);
      }}
    />
  );

  const urlField = (
    <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-input bg-background px-2">
      <Link2 className="size-3.5 shrink-0 text-muted-foreground" />
      <input
        value={urlValue}
        onChange={(event) => setUrlValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            applyUrl();
          }
        }}
        placeholder="https://images.example.com/photo.jpg"
        className="h-8 min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-muted-foreground/60"
      />
      <button
        type="button"
        onClick={applyUrl}
        className="shrink-0 text-[11px] font-semibold text-primary hover:underline"
      >
        Use
      </button>
    </div>
  );

  if (isAvatar) {
    return (
      <div>
        <span className="field-label">{label}</span>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5">
          <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-secondary/60">
            {value ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={value} alt="Profile preview" className="size-full object-cover" />
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="absolute right-0.5 top-0.5 grid size-5 place-items-center rounded bg-ink/80 text-white transition hover:bg-destructive"
                  aria-label="Remove photo"
                >
                  <X className="size-3" />
                </button>
              </>
            ) : (
              <ImagePlus className="size-5 text-muted-foreground" />
            )}
            {uploading && (
              <div className="absolute inset-0 grid place-items-center bg-ink/60">
                <Loader2 className="size-4 animate-spin text-white" />
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-medium transition hover:border-primary/40 hover:text-primary disabled:opacity-60"
              >
                <ImagePlus className="size-3" /> Upload
              </button>
              <span className="truncate text-[10px] text-muted-foreground">or paste a URL</span>
            </div>
            {urlField}
          </div>
        </div>
        {fileInput}
      </div>
    );
  }

  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="relative flex aspect-[16/9] items-center justify-center bg-secondary/60">
          {value ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={value} alt="Preview" className="size-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute right-2 top-2 grid size-7 place-items-center rounded-md bg-ink/80 text-white transition hover:bg-destructive"
                aria-label="Remove image"
              >
                <X className="size-3.5" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <ImagePlus className="size-7" />
              <p className="text-[11.5px]">Upload a photo or paste a hosted URL below</p>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 grid place-items-center bg-ink/60 backdrop-blur-sm">
              <Loader2 className="size-6 animate-spin text-white" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2 border-t border-border p-2.5 sm:flex-row">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md border border-border px-3 text-[12px] font-medium transition hover:border-primary/40 hover:text-primary disabled:opacity-60"
          >
            <ImagePlus className="size-3.5" /> Choose file
          </button>
          {urlField}
        </div>
        {fileInput}
      </div>
    </div>
  );
}
