"use client";
import styles from "./NotificationMenu.module.css";
import type { AppNotification } from "../../types/notifications";
import NotificationBell from "../NotificationBell/NotificationBell";
import NotificationItem from "../NotificationItem/NotificationItem";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { useDismiss } from "@/src/hooks/useDismiss";

type NotificationMenuProps = {
  notifications: AppNotification[];
};

export default function NotificationMenu({
  notifications,
}: NotificationMenuProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const handleDismiss = useCallback(() => {
    setIsOpen(false);
  }, []);
  useDismiss(menuRef, handleDismiss, isOpen);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div ref={menuRef} className={styles.wrapper}>
      <NotificationBell
        count={unreadCount}
        onClick={() => setIsOpen((prev) => !prev)}
        isOpen={isOpen}
      />

      {isOpen && (
        <div className={styles.dropdown}>
          <p className={styles.title}>Notification</p>
          <ul>
            {notifications.map((notification) => (
              <li key={notification.id}>
                <NotificationItem
                  notification={notification}
                  onSelect={() => setIsOpen(false)}
                />
              </li>
            ))}
          </ul>
          <Link
            href="/notifications"
            className={styles.seeAll}
            onClick={() => setIsOpen(false)}
          >
            See all notification
          </Link>
        </div>
      )}
    </div>
  );
}
