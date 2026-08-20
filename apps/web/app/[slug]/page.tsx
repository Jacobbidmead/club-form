import { notFound } from "next/navigation";
import client from "@/utils/sanity";
import PageBody from "../../components/templates/PageBody";
import { Page } from "../types/page-types.ts";
import { getPage } from "@/utils/queries/page";
import { getSiteSettings } from "@/utils/queries/siteSettings";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;

  const [page, siteSettings, allPages] = await Promise.all([
    getPage(slug),
    getSiteSettings(),
    client.fetch<Pick<Page, "title" | "slug">[]>(`
      *[_type == "page" && defined(slug.current)] | order(orderRank) {
        title,
        slug
      }
    `),
  ]);

  if (!page) return notFound();

  return (
    <PageBody
      page={page}
      pages={allPages}
      siteName={siteSettings?.siteName}
      siteSubtitle={siteSettings?.subtitle}
    />
  );
}

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "page" && defined(slug.current)]{ "slug": slug }`,
  );

  return slugs.map(({ slug }) => ({
    slug: slug.current,
  }));
}

export const revalidate = 60;

export const dynamicParams = true;
