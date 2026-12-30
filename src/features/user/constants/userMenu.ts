import type { UserMenuLink } from "../types/user";

export const USER_MENU_ITEMS: UserMenuLink[] = [
  {
    label: "Manage Account",
    href: "/account",
    icon: "/icons/user-menu/manage.svg",
  },
  {
    label: "Change Password",
    href: "/account/password",
    icon: "/icons/user-menu/key.svg",
  },
  {
    label: "Activity Log",
    href: "/activity-log",
    icon: "/icons/user-menu/activity.svg",
  },
];
