import { getNavPages } from "@/utils/queries/page";
import NavMenu from "../molecules/NavMenu";
import type { NavItemData } from "../types";

export default async function Nav() {
  const pages = await getNavPages();

  const items: NavItemData[] = pages.flatMap(({ title, slug }) =>
    slug ? [{ label: title ?? slug, href: `/${slug}` }] : [],
  );

  if (items.length === 0) return null;

  return (
    <nav aria-label="Main">
      <NavMenu items={items} />
    </nav>
  );
}
