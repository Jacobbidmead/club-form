import { defineQuery } from "groq";

import client from "@/utils/sanity";
import type { LandingPageQueryResult } from "@/sanity.types";
import { componentsFragment, heroFragment } from "./fragments";

export const landingPageQuery = defineQuery(`*[_id == "landingPage"][0]{
  title,
  hero { ${heroFragment} },
  ${componentsFragment}
}`);

export async function getLandingPage(): Promise<LandingPageQueryResult> {
  try {
    return await client.fetch(landingPageQuery);
  } catch (error) {
    console.error("Error fetching landing page:", error);
    return null;
  }
}
