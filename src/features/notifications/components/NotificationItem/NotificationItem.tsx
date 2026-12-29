import styles from "./NotificationItem.module.css";
import Image from "next/image";
import Link from "next/link";
import type { AppNotification } from "../../types/notifications";
import { NOTIFICATION_ICONS } from "../../constants/navigations";

type NotificationItemProps = {
  notification: AppNotification;
  onSelect: () => void;
};

export default function NotificationItem({
  notification,
  onSelect,
}: NotificationItemProps) {
  const content = (
    <>
      <span className={`${styles.icon} ${styles[notification.kind]}`}>
        <Image
          src={NOTIFICATION_ICONS[notification.kind]}
          alt=""
          width={14}
          height={14}
        />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{notification.title}</p>
        <p className={styles.description}>{notification.description}</p>
      </div>
    </>
  );

  if (notification.href) {
    return (
      <Link href={notification.href} className={styles.item} onClick={onSelect}>
        {content}
      </Link>
    );
  }

  return <div className={styles.item}>{content}</div>;
}
