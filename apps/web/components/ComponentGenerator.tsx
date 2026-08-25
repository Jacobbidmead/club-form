import { type ComponentType } from "react";

import { componentRegistry, type ComponentData } from "./component-registry";

export type SanityComponent = {
  _key: string;
  _type: string;
} & ComponentData;

type ComponentGeneratorProps = {
  components?: SanityComponent[];
};

export default function ComponentGenerator({ components = [] }: ComponentGeneratorProps) {
  return components.map((component) => {
    const registeredComponent = componentRegistry[component._type];

    if (!registeredComponent) {
      console.warn(`No UI component is registered for Sanity content type: ${component._type}`);
      return null;
    }

    const Component = registeredComponent as unknown as ComponentType<SanityComponent>;

    return <Component key={component._key} {...component} />;
  });
}
