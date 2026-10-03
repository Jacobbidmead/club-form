"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { css } from "styled-system/css";

import type { NavItemData } from "../types";

export default function NavItem({ label, href }: NavItemData) {
  const pathname = usePathname();
  const isCurrent = pathname === href;

  return (
    <li>
      <Link
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={css({
          display: "block",
          py: "2",
          _hover: { color: "brand" },
          _currentPage: { color: "brand", fontWeight: "600" },
        })}
      >
        {label}
      </Link>
    </li>
  );
}
