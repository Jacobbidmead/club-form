import Link from "next/link";

import { cta } from "styled-system/recipes";
import type { LinkData } from "../types";

export type CTAProps = Partial<LinkData>;

export default function CTA({ label, href, linkType, variant, size }: CTAProps) {
  if (!label || !href) return null;

  const className = cta({ variant: variant ?? undefined, size: size ?? undefined });

  if (linkType === "external") {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
