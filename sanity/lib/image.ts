import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

interface ImageDimensions {
  width: number;
  height: number;
}

/**
 * Resolves either a real Sanity image asset or a legacy plain URL string
 * (some projects were authored before the `image` field became an asset
 * type) to a renderable URL.
 */
export function resolveImageUrl(source: SanityImageSource | string, { width, height }: ImageDimensions): string {
  if (typeof source === "string") return source;
  return builder.image(source).width(width).height(height).url();
}
