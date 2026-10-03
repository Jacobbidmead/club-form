import { cache } from "react";
import { defineQuery } from "groq";

import client from "@/utils/sanity";
import type { SiteSettingsQueryResult } from "@/sanity.types";
import { imageFragment, linkFragment } from "./fragments";

export const siteSettingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
  siteTitle,
  logo { ${imageFragment} },
  headerSection {
    cta { ${linkFragment} },
    headerLogo { ${imageFragment} }
  },
  footerText,
  footerLinksTitle,
  footerLinks[] { ${linkFragment} },
  footerLogo { ${imageFragment} },
  email[] { _key, title, content, url },
  copyrightNotice
}`);

// Cached per request so the layout, metadata and pages share one fetch.
export const getSiteSettings = cache(async (): Promise<SiteSettingsQueryResult> => {
  try {
    return await client.fetch(siteSettingsQuery);
  } catch (error) {
    console.error("Error fetching site settings:", error);
    return null;
  }
});
