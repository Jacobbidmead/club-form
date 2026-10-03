import Image from "next/image";

import { urlFor } from "@/utils/image";
import type { SanityImageData } from "../types";

type SanityImageProps = {
  image?: SanityImageData | null;
  width: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export default function SanityImage({ image, width, sizes, className, priority }: SanityImageProps) {
  if (!image?.asset) return null;

  const dimensions = image.asset.metadata?.dimensions;
  const aspectRatio =
    dimensions?.width && dimensions?.height ? dimensions.height / dimensions.width : 9 / 16;
  const height = Math.round(width * aspectRatio);
  const lqip = image.asset.metadata?.lqip;

  return (
    <Image
      src={urlFor(image).width(width).height(height).url()}
      alt={image.alt ?? ""}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      priority={priority}
      placeholder={lqip ? "blur" : "empty"}
      blurDataURL={lqip ?? undefined}
    />
  );
}
