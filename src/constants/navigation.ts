import type { NavSection } from "../types/navigation";


export const NAV_SECTIONS: NavSection[] = [
  {
    items: [
      { label: "Dashboard", href: "/" },
      { label: "Products", href: "/products" },
      { label: "Favorites", href: "/favorites" },
      { label: "Inbox", href: "/inbox" },
      { label: "Order Lists", href: "/order-lists" },
      { label: "Product Stock", href: "/product-stock" },
    ],
  },

  {
    title: "PAGES",
    items: [
      { label: "Pricing", href: "/pricing" },
      { label: "Calendar", href: "/calendar" },
      { label: "To-Do", href: "/to-do" },
      { label: "Contact", href: "/contact" },
      { label: "Invoice", href: "/invoice" },
      { label: "UI Elements", href: "/ui-elements" },
      { label: "Team", href: "/team" },
      { label: "Table", href: "/table" },
    ],
  },

  {
    items: [{ label: "Settings", href: "/settings" }],
  },
];