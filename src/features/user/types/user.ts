import type { NavItem } from "@/src/types/navigation";

export type UserProfile = {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
};

export type UserMenuLink = NavItem & { icon: string };
