import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PageBody from "@/components/templates/PageBody";
import { getPage, getPageSlugs } from "@/utils/queries/page";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) notFound();

  return <PageBody components={page.components} />;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);

  return { title: page?.title ?? undefined };
}

export async function generateStaticParams() {
  const slugs = await getPageSlugs();

  return slugs.filter((slug): slug is string => Boolean(slug)).map((slug) => ({ slug }));
}

export const revalidate = 60;

export const dynamicParams = true;
