import { css } from "styled-system/css";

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
      className={css({
        display: "grid",
        gap: "6",
        px: "6",
        py: "10",
        mt: "16",
        borderTop: "1px solid",
        borderColor: "gray.200",
        background: "surface",
      })}
    >
      <div className={css({ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8" })}>
        <div className={css({ display: "grid", gap: "3", alignContent: "start" })}>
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
        </div>
        {footerLinks && footerLinks.length > 0 && (
          <nav className={css({ display: "grid", gap: "2", alignContent: "start" })}>
            {footerLinksTitle && <p className={css({ fontWeight: "600" })}>{footerLinksTitle}</p>}
            {footerLinks.map((link) => (
              <CTA key={link._key} {...link} />
            ))}
          </nav>
        )}
      </div>
      {copyrightNotice && <p className={css({ fontSize: "sm", color: "gray.600" })}>{copyrightNotice}</p>}
    </footer>
  );
}
