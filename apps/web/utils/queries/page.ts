import client from "../../../sanity/utils/sanity";
import { Page } from "@/app/types/page-types";

export async function getPage(slug: string): Promise<Page | null> {
  try {
    const data = await client.fetch<Page>(
      `*[_type == "page" && slug.current == $slug][0]{
        title,
        subtitle,
        slug,
        body,
        coverImage,
        projects[]->{
          title,
          slug,
          body,
          carousel[]{
            title,
            body,
            media {
              type,
              alt,
              image {
                asset->{
                  _id,
                  url
                }
              },
              video {
                asset->{
                  _id,
                  url
                }
              }
            }
          }
        }
      }`,
      { slug },
    );

    return data;
  } catch (error) {
    console.error(`Error fetching page with slug "${slug}":`, error);
    return null;
  }
}
