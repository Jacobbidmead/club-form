import type { ComponentType } from "react";

import CTA from "./atoms/CTA";
import Card from "./molecules/Card";
import Hero from "./organisms/Hero";
import TextSection from "./organisms/TextSection";
import type { ComponentOfType, PageComponentType } from "./types";

export type ComponentRegistry = {
  [K in PageComponentType]: ComponentType<ComponentOfType<K>>;
};

// Keyed by Sanity schema `name`. TypeScript errors here if a component is
// queried in `componentsFragment` but has no UI registered.
export const componentRegistry: ComponentRegistry = {
  hero: Hero,
  textSection: TextSection,
  cta: CTA,
  card: Card,
};
