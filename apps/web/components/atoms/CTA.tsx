import Link from "next/link";

import { cta } from "../../../../styled-system/recipes";

type CTAVariant = "primary" | "secondary" | "quiet";
type CTASize = "sm" | "md" | "lg";

export type CTAProps = {
  label?: string;
  linkType?: "internal" | "external";
  internalLink?: string;
  externalUrl?: string;
  variant?: CTAVariant;
  size?: CTASize;
};

export default function CTA({
  label,
  linkType = "internal",
  internalLink,
  externalUrl,
  variant = "primary",
  size = "md",
}: CTAProps) {
  const href = linkType === "external" ? externalUrl : internalLink;

  if (!label || !href) return null;

  return (
    <Link
      href={href}
      className={cta({ variant, size })}
      target={linkType === "external" ? "_blank" : undefined}
      rel={linkType === "external" ? "noopener noreferrer" : undefined}
    >
      {label}
    </Link>
  );
}
