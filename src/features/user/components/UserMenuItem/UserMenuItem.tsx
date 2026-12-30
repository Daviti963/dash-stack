import styles from "./UserMenuItem.module.css";
import type { UserMenuLink } from "../../types/user";
import Link from "next/link";
import Image from "next/image";

type UserMenuItemProps = {
  userLink: UserMenuLink;
  onSelect: () => void;
};

export default function UserMenuItem({
  userLink,
  onSelect,
}: UserMenuItemProps) {
  return (
    <Link href={userLink.href} onClick={onSelect} className={styles.item}>
      <span className={styles.icon} aria-hidden="true">
        <Image src={userLink.icon} alt="" width={18} height={14} />
      </span>
      {userLink.label}
    </Link>
  );
}
