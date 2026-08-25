import { hero } from "./component-schemas/hero";
import { cta } from "./component-schemas/cta";
import { card } from "./component-schemas/card";
import { textSection } from "./component-schemas/textSection";

// Add every new object component schema to this list.
export const pageComponents = [
  { type: hero.name },
  { type: textSection.name },
  { type: cta.name },
  { type: card.name },
];
