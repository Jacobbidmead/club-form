import { type ComponentType } from "react";

import { componentRegistry } from "./component-registry";
import type { PageComponent } from "./types";

type ComponentGeneratorProps = {
  components?: PageComponent[];
};

export default function ComponentGenerator({ components = [] }: ComponentGeneratorProps) {
  return components.map((component) => {
    const registeredComponent = componentRegistry[component._type];

    if (!registeredComponent) {
      console.warn(`No UI component is registered for Sanity content type: ${component._type}`);
      return null;
    }

    // TypeScript can't correlate the registry entry with the narrowed union member.
    const Component = registeredComponent as ComponentType<PageComponent>;

    return <Component key={component._key} {...component} />;
  });
}
