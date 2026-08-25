import { siteSettings } from "./siteSettings";
import { page } from "./page";
import { landingPage } from "./landingPage";
import { cta } from "./component-schemas/cta";
import { card } from "./component-schemas/card";
import { hero } from "./component-schemas/hero";
import { textSection } from "./component-schemas/textSection";
import { textContentWithLink } from "./component-schemas/textContentWithLink";

export const schemaTypes = [
  siteSettings,
  page,
  landingPage,
  textSection,
  textContentWithLink,
  hero,
  cta,
  card,
];
