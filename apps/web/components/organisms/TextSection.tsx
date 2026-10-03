import { PortableText } from "@portabletext/react";
import { css } from "styled-system/css";
import { Grid, Stack } from "styled-system/jsx";
import { container } from "styled-system/patterns";

import SanityImage from "../atoms/SanityImage";
import type { ComponentOfType } from "../types";

export default function TextSection({ title, subtitle, body, image }: ComponentOfType<"textSection">) {
  return (
    <section className={container({ py: "12" })}>
      <Grid columns={{ base: 1, tablet: image?.asset ? 2 : 1 }} gap="8" alignItems="center">
        <Stack gap="4">
          {title && <h2 className={css({ fontSize: "3xl", fontWeight: "bold" })}>{title}</h2>}
          {subtitle && <p className={css({ fontSize: "lg", color: "gray.600" })}>{subtitle}</p>}
          {body && (
            <Stack gap="4" lineHeight="relaxed">
              <PortableText value={body} />
            </Stack>
          )}
        </Stack>
        <SanityImage
          image={image}
          width={1000}
          sizes="(min-width: 668px) 50vw, 100vw"
          className={css({ w: "full", h: "auto", borderRadius: "lg" })}
        />
      </Grid>
    </section>
  );
}
