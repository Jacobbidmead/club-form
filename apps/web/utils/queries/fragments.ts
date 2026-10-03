// Shared GROQ projections. Interpolated into the queries in this folder so
// every component is fetched with the same shape wherever it appears.

export const imageFragment = /* groq */ `
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
  alt,
  hotspot,
  crop
`;

// Resolves a CTA's internal reference or external URL into a single `href`.
export const linkFragment = /* groq */ `
  _key,
  label,
  linkType,
  variant,
  size,
  "href": select(
    linkType == "external" => externalUrl,
    internalLink->_type == "landingPage" => "/",
    defined(internalLink->slug.current) => "/" + internalLink->slug.current
  )
`;

export const heroFragment = /* groq */ `
  heading,
  subtitle,
  image { ${imageFragment} },
  ctas[] { ${linkFragment} }
`;

// Add a branch here for every component listed in apps/sanity/schemas/page-components.ts.
export const componentsFragment = /* groq */ `
  components[] {
    _key,
    _type,
    _type == "hero" => { ${heroFragment} },
    _type == "textSection" => {
      title,
      subtitle,
      body,
      image { ${imageFragment} }
    },
    _type == "cta" => { ${linkFragment} },
    _type == "card" => {
      eyebrow,
      title,
      subtitle,
      description,
      variant,
      image { ${imageFragment} },
      cta { ${linkFragment} }
    }
  }
`;
