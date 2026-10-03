import Link from "next/link";
import { css } from "styled-system/css";
import { Container, HStack } from "styled-system/jsx";

import type { SiteSettingsQueryResult } from "@/sanity.types";
import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";
import Nav from "../organisms/Nav";

type HeaderProps = {
  settings: SiteSettingsQueryResult;
};

export default function Header({ settings }: HeaderProps) {
  const logo = settings?.headerSection?.headerLogo ?? settings?.logo;
  const siteTitle = settings?.siteTitle ?? "Club Form";

  return (
    <header className={css({ borderBottom: "1px solid", borderColor: "gray.200" })}>
      <Container>
        <HStack justify="space-between" flexWrap="wrap" gap="4" py="4">
          <Link href="/" aria-label={siteTitle} className={css({ fontSize: "xl", fontWeight: "bold" })}>
            {logo?.asset ? (
              <SanityImage image={{ ...logo, alt: siteTitle }} width={160} className={css({ h: "10", w: "auto" })} />
            ) : (
              siteTitle
            )}
          </Link>
          <HStack gap="5">
            <Nav />
            {settings?.headerSection?.cta && <CTA {...settings.headerSection.cta} />}
          </HStack>
        </HStack>
      </Container>
    </header>
  );
}
