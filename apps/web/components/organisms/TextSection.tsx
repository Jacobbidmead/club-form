import { PortableText } from "@portabletext/react";
import { css } from "styled-system/css";

import SanityImage from "../atoms/SanityImage";
import type { ComponentOfType } from "../types";

export default function TextSection({ title, subtitle, body, image }: ComponentOfType<"textSection">) {
  return (
    <section
      className={css({
        display: "grid",
        gap: "8",
        py: "12",
        px: "6",
        maxW: "6xl",
        mx: "auto",
        gridTemplateColumns: { base: "1fr", tablet: image?.asset ? "1fr 1fr" : "1fr" },
        alignItems: "center",
      })}
    >
      <div className={css({ display: "grid", gap: "4" })}>
        {title && <h2 className={css({ fontSize: "3xl", fontWeight: "bold" })}>{title}</h2>}
        {subtitle && <p className={css({ fontSize: "lg", color: "gray.600" })}>{subtitle}</p>}
        {body && (
          <div className={css({ display: "grid", gap: "4", lineHeight: "relaxed" })}>
            <PortableText value={body} />
          </div>
        )}
      </div>
      <SanityImage
        image={image}
        width={1000}
        sizes="(min-width: 668px) 50vw, 100vw"
        className={css({ w: "full", h: "auto", borderRadius: "lg" })}
      />
    </section>
  );
}
