import type { AppNotification } from "../features/notifications/types/notifications";

export const NOTIFICATOINS: AppNotification[] = [
  {
    id: "notif-1",
    kind: "settings",
    title: "Settings",
    description: "Update Dashboard",
    href: "/settings",
    isRead: false,
  },
  {
    id: "notif-2",
    kind: "event",
    title: "Event Update",
    description: "An event date update again",
    href: "/calendar",
    isRead: false,
  },
  {
    id: "notif-3",
    kind: "profile",
    title: "Profile",
    description: "Update your profile",
    href: "/profile",
    isRead: true,
  },
  {
    id: "notif-4",
    kind: "error",
    title: "Application Error",
    description: "Check your running application",
    isRead: false,
  },
];
