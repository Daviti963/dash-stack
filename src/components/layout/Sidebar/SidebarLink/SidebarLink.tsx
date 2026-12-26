"use client";
import styles from "./SidebarLink.module.css";
import Link from "next/link";
import type { NavItem } from "@/src/types/navigation";
import { usePathname } from "next/navigation";
import { isActivePath } from "@/src/utils/isActivePath";

type SidebarLinkProps = {
  item: NavItem;
};

export default function SidebarLink({ item }: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive = isActivePath(pathname, item.href);
  return (
    <Link
      className={`${styles.link} ${isActive ? styles.active : ""}`}
      href={item.href}
    >
      {item.label}
    </Link>
  );
}
