import type { PageQueryResult } from "@/sanity.types";

export type PageComponent = NonNullable<NonNullable<PageQueryResult>["components"]>[number];

export type PageComponentType = PageComponent["_type"];

export type ComponentOfType<T extends PageComponentType> = Extract<PageComponent, { _type: T }>;

export type HeroData = Omit<ComponentOfType<"hero">, "_key" | "_type">;

export type LinkData = Omit<ComponentOfType<"cta">, "_key" | "_type">;

export type SanityImageData = Omit<NonNullable<ComponentOfType<"card">["image"]>, "alt"> & {
  alt?: string | null;
};

export type NavItemData = {
  label: string;
  href: string;
};
