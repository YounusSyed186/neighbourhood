"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";

type UploadResponse = {
  ok: boolean;
  url?: string;
  error?: string;
};

export function ImageUploadField({
  name,
  defaultValue,
  entity,
  label = "Upload image"
}: {
  name: string;
  defaultValue?: string | null;
  entity: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(file?: File | null) {
    if (!file) return;
    setUploading(true);
    setError("");

    const body = new FormData();
    body.append("file", file);
    body.append("area", "events");
    body.append("entity", entity || "event-image");

    try {
      const response = await fetch("/admin/upload", {
        method: "POST",
        body
      });
      const data = (await response.json()) as UploadResponse;
      if (!response.ok || !data.ok || !data.url) {
        throw new Error(data.error ?? "Upload failed.");
      }
      setUrl(data.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="grid gap-2">
      <input type="hidden" name={name} value={url} />
      {url && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="h-16 w-20 rounded-md object-cover" />
          <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{url}</p>
          <button
            type="button"
            onClick={() => setUrl("")}
            className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Remove uploaded image"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <label className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-bold text-foreground transition-colors hover:border-nv-red/50 hover:text-nv-red">
        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
        {uploading ? "Uploading..." : label}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          disabled={uploading}
          onChange={(event) => void upload(event.target.files?.[0])}
        />
      </label>
      {error && <p className="text-xs font-semibold text-nv-red">{error}</p>}
    </div>
  );
}
