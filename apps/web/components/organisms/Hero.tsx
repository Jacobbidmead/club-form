import { css } from "styled-system/css";

import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";
import type { HeroData } from "../types";

export default function Hero({ heading, subtitle, image, ctas }: Partial<HeroData>) {
  if (!heading) return null;

  return (
    <section className={css({ display: "grid", gap: "6", py: "16", px: "6", maxW: "6xl", mx: "auto" })}>
      <div className={css({ display: "grid", gap: "4", maxW: "3xl" })}>
        <h1 className={css({ fontSize: { base: "4xl", tablet: "6xl" }, fontWeight: "bold", lineHeight: "tight" })}>
          {heading}
        </h1>
        {subtitle && <p className={css({ fontSize: "xl", color: "gray.600" })}>{subtitle}</p>}
        {ctas && ctas.length > 0 && (
          <div className={css({ display: "flex", flexWrap: "wrap", gap: "3" })}>
            {ctas.map((link) => (
              <CTA key={link._key} {...link} />
            ))}
          </div>
        )}
      </div>
      <SanityImage
        image={image}
        width={1600}
        sizes="(min-width: 1152px) 1152px, 100vw"
        priority
        className={css({ w: "full", h: "auto", borderRadius: "lg" })}
      />
    </section>
  );
}
