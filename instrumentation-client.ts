import posthog from "posthog-js";
import { getPostHogConfig } from "@/lib/posthog";

const posthogConfig = getPostHogConfig();

if (typeof window !== "undefined" && posthogConfig) {
  posthog.init(posthogConfig.key, {
    api_host: posthogConfig.host,
    defaults: "2026-01-30",
    autocapture: true,
    capture_exceptions: true,
  });
}
