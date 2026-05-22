declare module "*.jpg" {
  import type { StaticAsset } from "@/lib/assets";
  const src: StaticAsset;
  export default src;
}

declare module "*.jpeg" {
  import type { StaticAsset } from "@/lib/assets";
  const src: StaticAsset;
  export default src;
}

declare module "*.png" {
  import type { StaticAsset } from "@/lib/assets";
  const src: StaticAsset;
  export default src;
}

declare module "*.webp" {
  import type { StaticAsset } from "@/lib/assets";
  const src: StaticAsset;
  export default src;
}
