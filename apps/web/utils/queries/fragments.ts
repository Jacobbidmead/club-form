export const imageFragment = `
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
  alt,
  hotspot,
  crop
`;

export const linkFragment = `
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

export const heroFragment = `
  heading,
  subtitle,
  image { ${imageFragment} },
  ctas[] { ${linkFragment} }
`;

export const componentsFragment = `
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
