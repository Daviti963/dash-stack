import styles from "./UserMenuTrigger.module.css";
import Image from "next/image";
import type { UserProfile } from "../../types/user";

type UserMenuTriggerProps = {
  user: UserProfile;
  onClick: () => void;
  isOpen: boolean;
};

export default function UserMenuTrigger({
  user,
  onClick,
  isOpen,
}: UserMenuTriggerProps) {
  return (
    <button
      type="button"
      className={styles.trigger}
      onClick={onClick}
      aria-expanded={isOpen}
    >
      <Image
        className={styles.avatar}
        src={user.avatarUrl}
        width={44}
        height={44}
        alt=""
      />

      <span className={styles.info}>
        <span className={styles.name}>{user.name}</span>
        <span className={styles.role}>{user.role}</span>
      </span>

      <span
        aria-hidden="true"
        className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="6"
          height="4"
          viewBox="0 0 6 4"
          fill="none"
        >
          <path
            d="M3 2.79289L0.731617 0.146447C0.56425 -0.0488155 0.292893 -0.0488155 0.125526 0.146447C-0.0418419 0.341709 -0.0418419 0.658291 0.125526 0.853553L2.69695 3.85355C2.86432 4.04882 3.13568 4.04882 3.30305 3.85355L5.87447 0.853553C6.04184 0.658291 6.04184 0.341709 5.87447 0.146447C5.70711 -0.0488155 5.43575 -0.0488155 5.26838 0.146447L3 2.79289Z"
            fill="#565656"
          />
        </svg>
      </span>
    </button>
  );
}
