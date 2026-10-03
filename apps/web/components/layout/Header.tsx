import Link from "next/link";
import { css } from "styled-system/css";

import type { NavPagesQueryResult, SiteSettingsQueryResult } from "@/sanity.types";
import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";

type HeaderProps = {
  settings: SiteSettingsQueryResult;
  pages: NavPagesQueryResult;
};

export default function Header({ settings, pages }: HeaderProps) {
  const logo = settings?.headerSection?.headerLogo ?? settings?.logo;
  const siteTitle = settings?.siteTitle ?? "Club Form";

  return (
    <header
      className={css({
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "4",
        px: "6",
        py: "4",
        borderBottom: "1px solid",
        borderColor: "gray.200",
      })}
    >
      <Link href="/" aria-label={siteTitle} className={css({ fontSize: "xl", fontWeight: "bold" })}>
        {logo?.asset ? (
          <SanityImage image={{ ...logo, alt: siteTitle }} width={160} className={css({ h: "10", w: "auto" })} />
        ) : (
          siteTitle
        )}
      </Link>
      <nav className={css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5" })}>
        {pages.map(
          ({ title, slug }) =>
            slug && (
              <Link key={slug} href={`/${slug}`} className={css({ _hover: { color: "brand" } })}>
                {title}
              </Link>
            ),
        )}
        {settings?.headerSection?.cta && <CTA {...settings.headerSection.cta} />}
      </nav>
    </header>
  );
}
