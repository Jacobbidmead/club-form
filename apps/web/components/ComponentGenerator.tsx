import { type ComponentType } from "react";

import { componentRegistry, type ComponentData } from "./component-registry";

export type SanityComponent = {
  _key: string;
  _type: "component";
  contentType: string;
  props?: ComponentData;
};

type ComponentGeneratorProps = {
  components?: SanityComponent[];
};

export default function ComponentGenerator({ components = [] }: ComponentGeneratorProps) {
  return components.map(({ _key, contentType, props = {} }) => {
    const registeredComponent = componentRegistry[contentType];

    if (!registeredComponent) {
      console.warn(`No UI component is registered for Sanity content type: ${contentType}`);
      return null;
    }

    const Component = registeredComponent as unknown as ComponentType<ComponentData>;

    return <Component key={_key} {...props} />;
  });
}
