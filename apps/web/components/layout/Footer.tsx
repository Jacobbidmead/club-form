import { css } from "styled-system/css";
import { Container, Flex, Stack } from "styled-system/jsx";

import type { SiteSettingsQueryResult } from "@/sanity.types";
import CTA from "../atoms/CTA";
import SanityImage from "../atoms/SanityImage";

type FooterProps = {
  settings: SiteSettingsQueryResult;
};

export default function Footer({ settings }: FooterProps) {
  if (!settings) return null;

  const { footerText, footerLogo, footerLinksTitle, footerLinks, email, copyrightNotice, siteTitle } =
    settings;

  return (
    <footer
      className={css({ mt: "16", py: "10", borderTop: "1px solid", borderColor: "gray.200", background: "surface" })}
    >
      <Container>
        <Stack gap="6">
          <Flex wrap="wrap" justify="space-between" gap="8">
            <Stack gap="3">
              <SanityImage
                image={footerLogo ? { ...footerLogo, alt: siteTitle ?? "" } : null}
                width={160}
                className={css({ h: "10", w: "auto" })}
              />
              {footerText && <p className={css({ fontWeight: "600" })}>{footerText}</p>}
              {email?.map((item) => (
                <p key={item._key}>
                  {item.title && <span className={css({ fontWeight: "600" })}>{item.title}: </span>}
                  {item.url ? <a href={item.url}>{item.content}</a> : item.content}
                </p>
              ))}
            </Stack>
            {footerLinks && footerLinks.length > 0 && (
              <nav aria-label="Footer">
                <Stack gap="2">
                  {footerLinksTitle && <p className={css({ fontWeight: "600" })}>{footerLinksTitle}</p>}
                  {footerLinks.map((link) => (
                    <CTA key={link._key} {...link} />
                  ))}
                </Stack>
              </nav>
            )}
          </Flex>
          {copyrightNotice && <p className={css({ fontSize: "sm", color: "gray.600" })}>{copyrightNotice}</p>}
        </Stack>
      </Container>
    </footer>
  );
}
