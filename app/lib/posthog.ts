export type PostHogConfig = {
  key: string;
  host: string;
};

function isUnsetOrPlaceholder(value: string | undefined) {
  return !value || value.includes("your-") || value.includes("YOUR_");
}

function isEnabled(value: string | undefined) {
  return value === "1" || value === "true" || value === "yes";
}

export function getPostHogConfig(): PostHogConfig | null {
  if (isEnabled(process.env.NEXT_PUBLIC_POSTHOG_DISABLED)) return null;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY || process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (isUnsetOrPlaceholder(key)) return null;

  const enabledInDev = isEnabled(process.env.NEXT_PUBLIC_POSTHOG_ENABLE_DEV);
  if (process.env.NODE_ENV !== "production" && !enabledInDev) return null;

  return {
    key,
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
  };
}

export function isPostHogEnabled() {
  return Boolean(getPostHogConfig());
}
