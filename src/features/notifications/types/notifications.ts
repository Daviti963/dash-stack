export type NotificationKind = "settings" | "event" | "profile" | "error";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  description: string;
  href?: string;
  isRead: boolean;
};
