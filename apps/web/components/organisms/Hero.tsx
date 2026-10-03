import { css } from "styled-system/css";
import { Stack, Wrap } from "styled-system/jsx";
import { container } from "styled-system/patterns";

import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";
import type { HeroData } from "../types";

export default function Hero({ heading, subtitle, image, ctas }: Partial<HeroData>) {
  if (!heading) return null;

  return (
    <section className={container({ py: "16" })}>
      <Stack gap="6">
        <Stack gap="4" maxW="3xl">
          <h1
            className={css({
              fontSize: { base: "4xl", tablet: "6xl" },
              fontWeight: "bold",
              lineHeight: "tight",
            })}>
            {heading}
          </h1>
          {subtitle && <p className={css({ fontSize: "xl", color: "gray.600" })}>{subtitle}</p>}
          {ctas && ctas.length > 0 && (
            <Wrap gap="3">
              {ctas.map((link) => (
                <CTA key={link._key} {...link} />
              ))}
            </Wrap>
          )}
        </Stack>
        <SanityImage
          image={image}
          width={1600}
          sizes="(min-width: 1280px) 1280px, 100vw"
          priority
          className={css({ w: "full", h: "auto", borderRadius: "lg" })}
        />
      </Stack>
    </section>
  );
}
