import type { ComponentType } from "react";

import CTA from "./atoms/CTA";

export type ComponentData = Record<string, unknown>;

export type ComponentRegistry = Record<string, ComponentType<never>>;

export const componentRegistry: ComponentRegistry = {
  cta: CTA,
};
