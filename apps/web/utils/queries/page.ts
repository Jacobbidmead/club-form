import { cache } from "react";
import { defineQuery } from "groq";

import client from "@/utils/sanity";
import type { NavPagesQueryResult, PageQueryResult, PageSlugsQueryResult } from "@/sanity.types";
import { componentsFragment } from "./fragments";

export const pageQuery = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  ${componentsFragment}
}`);

export const pageSlugsQuery = defineQuery(
  `*[_type == "page" && defined(slug.current)].slug.current`,
);

export const navPagesQuery = defineQuery(
  `*[_type == "page" && defined(slug.current)] | order(title asc) { title, "slug": slug.current }`,
);

// Cached per request so generateMetadata and the page share one fetch.
export const getPage = cache(async (slug: string): Promise<PageQueryResult> => {
  try {
    return await client.fetch(pageQuery, { slug });
  } catch (error) {
    console.error(`Error fetching page with slug "${slug}":`, error);
    return null;
  }
});

export async function getPageSlugs(): Promise<PageSlugsQueryResult> {
  try {
    return await client.fetch(pageSlugsQuery);
  } catch (error) {
    console.error("Error fetching page slugs:", error);
    return [];
  }
}

export async function getNavPages(): Promise<NavPagesQueryResult> {
  try {
    return await client.fetch(navPagesQuery);
  } catch (error) {
    console.error("Error fetching navigation pages:", error);
    return [];
  }
}
