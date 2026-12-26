export type NavItem = {
  label: string;
  href: string;
};

export type NavSection = {
  title?: string;
  items: NavItem[];
};
