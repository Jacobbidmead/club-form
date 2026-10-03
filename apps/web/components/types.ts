import type { PageQueryResult } from "@/sanity.types";

// Every component a content editor can add to a page body, as returned by `componentsFragment`.
export type PageComponent = NonNullable<NonNullable<PageQueryResult>["components"]>[number];

export type PageComponentType = PageComponent["_type"];

export type ComponentOfType<T extends PageComponentType> = Extract<PageComponent, { _type: T }>;

export type HeroData = Omit<ComponentOfType<"hero">, "_key" | "_type">;

// A CTA after `linkFragment` has resolved it to an `href`.
export type LinkData = Omit<ComponentOfType<"cta">, "_key" | "_type">;

// An image projected with `imageFragment`. Not every image schema has an `alt` field yet.
export type SanityImageData = Omit<NonNullable<ComponentOfType<"card">["image"]>, "alt"> & {
  alt?: string | null;
};

export type NavItemData = {
  label: string;
  href: string;
};
