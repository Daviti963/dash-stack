import type { NotificationKind } from "../types/notifications";

export const MAX_NOTIFICATION_COUNT = 99;


export const NOTIFICATION_ICONS: Record<NotificationKind, string> = {
  settings: "/icons/notifications/settings.svg",
  event: "/icons/notifications/event.svg",
  profile: "/icons/notifications/profile.svg",
  error: "/icons/notifications/error.svg",
};