import client from "../../../sanity/utils/sanity";

export async function getSiteSettings() {
  try {
    const query = `*[_type == "siteSettings"][0]{
      siteName,
      subtitle,
    }`;

    const siteSettings = await client.fetch(query);
    return siteSettings;
  } catch (error) {
    console.error("Error fetching site settings:", error);
    return null;
  }
}
