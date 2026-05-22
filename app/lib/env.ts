type PublicSupabaseEnv = {
  url: string;
  anonKey: string;
};

function isUnsetOrPlaceholder(value: string | undefined): value is undefined {
  if (!value) return true;

  return (
    value.includes("YOUR_PROJECT_REF") ||
    value.startsWith("your-") ||
    value.startsWith("gsk_your_") ||
    value.startsWith("sk-your-") ||
    value.startsWith("re_your_")
  );
}

function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (isUnsetOrPlaceholder(value)) {
    throw new Error(
      `Missing ${key}. Copy .env.example to .env.local and fill in the value.`,
    );
  }

  return value;
}

export function getPublicSupabaseEnv(): PublicSupabaseEnv {
  return {
    url: getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: getRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  };
}

export function hasPublicSupabaseEnv(): boolean {
  return (
    !isUnsetOrPlaceholder(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    !isUnsetOrPlaceholder(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

export function getSupabaseServiceRoleKey(): string {
  return getRequiredEnv("SUPABASE_SERVICE_ROLE_KEY");
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:8080";
}

export function getDefaultSuburbSlug(): string {
  return process.env.NEXT_PUBLIC_DEFAULT_SUBURB_SLUG ?? "little-bay";
}

export function getAdminUploadBucket(): string {
  return process.env.SUPABASE_ADMIN_UPLOAD_BUCKET
    ?? process.env.SUPABASE_SEED_ASSET_BUCKET
    ?? "neighbourhood-voice-admin-assets";
}

export function getCloudinaryCloudName(): string {
  return getRequiredEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME");
}

export function getCloudinaryApiKey(): string | undefined {
  return isUnsetOrPlaceholder(process.env.CLOUDINARY_API_KEY)
    ? undefined
    : process.env.CLOUDINARY_API_KEY;
}

export function getCloudinaryApiSecret(): string | undefined {
  return isUnsetOrPlaceholder(process.env.CLOUDINARY_API_SECRET)
    ? undefined
    : process.env.CLOUDINARY_API_SECRET;
}

export function getCloudinaryUploadPreset(): string | undefined {
  return isUnsetOrPlaceholder(process.env.CLOUDINARY_UPLOAD_PRESET)
    ? undefined
    : process.env.CLOUDINARY_UPLOAD_PRESET;
}

export function getCloudinaryAdminFolder(): string {
  return process.env.CLOUDINARY_ADMIN_FOLDER ?? "neighbourhood-voice/admin";
}

export function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function getGeminiApiKey(): string {
  return getRequiredEnv("GEMINI_API_KEY");
}

export function getGeminiEmbeddingModel(): string {
  return process.env.GEMINI_EMBEDDING_MODEL ?? "gemini-embedding-2";
}

export function getGeminiEmbeddingDimensions(): number {
  const dimensions = Number(process.env.GEMINI_EMBEDDING_DIMENSIONS ?? 1536);

  if (!Number.isInteger(dimensions) || dimensions <= 0) {
    throw new Error("GEMINI_EMBEDDING_DIMENSIONS must be a positive integer.");
  }

  return dimensions;
}

export function getGroqApiKey(): string {
  return getRequiredEnv("GROQ_API_KEY");
}

export function getGroqBaseUrl(): string {
  return process.env.GROQ_BASE_URL ?? "https://api.groq.com/openai/v1";
}

export function getGroqLlmModel(): string {
  return process.env.GROQ_LLM_MODEL ?? "llama-3.3-70b-versatile";
}
