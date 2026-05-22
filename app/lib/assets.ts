export type StaticAsset = string | { src: string };

export const assetUrl = (asset: StaticAsset) =>
  typeof asset === "string" ? asset : asset.src;
