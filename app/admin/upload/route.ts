import { NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { requireAdmin } from "@/lib/admin";
import {
  getCloudinaryAdminFolder,
  getCloudinaryApiKey,
  getCloudinaryApiSecret,
  getCloudinaryCloudName,
  getCloudinaryUploadPreset
} from "@/lib/env";

export const dynamic = "force-dynamic";

const MAX_IMAGE_FILE_SIZE = 8 * 1024 * 1024;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function safeSegment(value: FormDataEntryValue | string | null) {
  return String(value || "admin")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "admin";
}

function signCloudinaryParams(params: Record<string, string>, apiSecret: string) {
  const payload = Object.entries(params)
    .filter(([, value]) => value)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  return createHash("sha1").update(`${payload}${apiSecret}`).digest("hex");
}

async function uploadToCloudinary(file: File, publicId: string) {
  const cloudName = getCloudinaryCloudName();
  const apiKey = getCloudinaryApiKey();
  const apiSecret = getCloudinaryApiSecret();
  const uploadPreset = getCloudinaryUploadPreset();
  const body = new FormData();

  body.append("file", file, file.name);
  body.append("public_id", publicId);

  if (apiKey && apiSecret) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signedParams = {
      overwrite: "true",
      public_id: publicId,
      timestamp
    };

    body.append("api_key", apiKey);
    body.append("overwrite", signedParams.overwrite);
    body.append("timestamp", timestamp);
    body.append("signature", signCloudinaryParams(signedParams, apiSecret));
  } else if (uploadPreset) {
    body.append("upload_preset", uploadPreset);
  } else {
    throw new Error("Missing Cloudinary credentials. Add CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET, or set CLOUDINARY_UPLOAD_PRESET.");
  }

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message ?? "Cloudinary upload failed.");
  }

  return {
    path: data.public_id as string,
    url: (data.secure_url ?? data.url) as string
  };
}

export async function POST(request: Request) {
  try {
    await requireAdmin();

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "Choose an image first." }, { status: 400 });
    }

    if (!IMAGE_TYPES.has(file.type)) {
      return NextResponse.json({ ok: false, error: "Only JPG, PNG, WebP or GIF images are allowed." }, { status: 400 });
    }

    if (file.size > MAX_IMAGE_FILE_SIZE) {
      return NextResponse.json({ ok: false, error: "Image must be 8MB or smaller." }, { status: 400 });
    }

    const area = safeSegment(formData.get("area"));
    const entity = safeSegment(formData.get("entity"));
    const folder = getCloudinaryAdminFolder()
      .split("/")
      .map((segment) => safeSegment(segment))
      .join("/");

    const uploaded = await uploadToCloudinary(file, `${folder}/${area}/${entity}/${Date.now()}-${randomUUID()}`);

    return NextResponse.json({
      ok: true,
      provider: "cloudinary",
      path: uploaded.path,
      url: uploaded.url,
      fileName: file.name,
      size: file.size,
      contentType: file.type
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image upload failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
