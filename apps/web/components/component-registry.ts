import type { ComponentType } from "react";

export type ComponentData = Record<string, unknown>;

export type ComponentRegistry = Record<string, ComponentType<never>>;

export const componentRegistry: ComponentRegistry = {};
