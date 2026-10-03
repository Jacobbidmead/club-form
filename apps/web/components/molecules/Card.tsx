import { css } from "styled-system/css";
import { stack } from "styled-system/patterns";

import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";
import type { ComponentOfType } from "../types";

export default function Card({
  image,
  eyebrow,
  title,
  subtitle,
  description,
  cta,
  variant,
}: ComponentOfType<"card">) {
  const featured = variant === "featured";

  return (
    <article
      className={stack({
        gap: "3",
        maxW: "md",
        mx: "auto",
        my: "8",
        p: "6",
        borderRadius: "lg",
        border: "1px solid",
        borderColor: featured ? "brand" : "gray.200",
        background: featured ? "surface" : "white",
      })}
    >
      <SanityImage
        image={image}
        width={800}
        sizes="(min-width: 448px) 448px, 100vw"
        className={css({ w: "full", h: "auto", borderRadius: "md" })}
      />
      {eyebrow && (
        <p className={css({ fontSize: "sm", fontWeight: "600", textTransform: "uppercase", color: "brand" })}>
          {eyebrow}
        </p>
      )}
      {title && <h3 className={css({ fontSize: "2xl", fontWeight: "bold" })}>{title}</h3>}
      {subtitle && <p className={css({ color: "gray.600" })}>{subtitle}</p>}
      {description && <p>{description}</p>}
      {cta && (
        <div>
          <CTA {...cta} />
        </div>
      )}
    </article>
  );
}
