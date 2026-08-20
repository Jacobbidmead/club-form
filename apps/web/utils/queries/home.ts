import client from "../../../sanity/utils/sanity";
import { HomePage } from "@/app/types/page-types";

export async function getHomePage(): Promise<HomePage | null> {
  try {
    const data = await client.fetch<HomePage>(
      `*[_type == "homePage"][0]{
        title,
        subtitle,
        body,
        featuredPages[]->{
          title,
          slug,
          coverImage{
            asset->{_id,url},
            alt
          }
        }
      }`,
    );

    return data;
  } catch (error) {
    console.error("Error fetching home page:", error);
    return null;
  }
}
