"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { css } from "styled-system/css";

import NavItem from "../atoms/NavItem";
import type { NavItemData } from "../types";

type NavMenuProps = {
  items: NavItemData[];
};

export default function NavMenu({ items }: NavMenuProps) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <div
      className={css({ position: "relative" })}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenOn(null);
      }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenOn(open ? null : pathname)}
        className={css({
          display: { base: "inline-flex", tablet: "none" },
          alignItems: "center",
          justifyContent: "center",
          w: "10",
          h: "10",
          fontSize: "xl",
          borderRadius: "md",
          cursor: "pointer",
          _hover: { background: "surface" },
          _focusVisible: { outline: "3px solid", outlineColor: "brand" },
        })}>
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
      </button>
      <ul
        id="main-menu"
        data-state={open ? "open" : "closed"}
        className={css({
          display: { base: "none", tablet: "flex" },
          flexDirection: { base: "column", tablet: "row" },
          gap: { base: "1", tablet: "5" },
          position: { base: "absolute", tablet: "static" },
          top: "full",
          right: "0",
          zIndex: "10",
          minW: { base: "48", tablet: "auto" },
          p: { base: "4", tablet: "0" },
          mt: { base: "2", tablet: "0" },
          background: { base: "white", tablet: "transparent" },
          border: { base: "1px solid", tablet: "none" },
          borderColor: "gray.200",
          borderRadius: "md",
          listStyle: "none",
          _open: { display: "flex" },
        })}>
        {items.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </ul>
    </div>
  );
}
