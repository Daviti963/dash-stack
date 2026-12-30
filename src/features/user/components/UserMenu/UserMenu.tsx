"use client";
import styles from "./UserMenu.module.css";
import Image from "next/image";
import UserMenuTrigger from "../UserMenuTrigger/UserMenuTrigger";
import type { UserProfile } from "../../types/user";
import { useCallback, useRef, useState } from "react";
import { useDismiss } from "@/src/hooks/useDismiss";
import UserMenuItem from "../UserMenuItem/UserMenuItem";
import { USER_MENU_ITEMS } from "../../constants/userMenu";
import LogoutButton from "@/src/features/auth/components/LogoutButton/LogoutButton";

type UserMenuProps = {
  user: UserProfile;
};

export default function UserMenu({ user }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  const handleDismiss = useCallback(() => {
    setIsOpen(false);
  }, []);

  useDismiss(menuRef, handleDismiss, isOpen);
  return (
    <div ref={menuRef} className={styles.wrapper}>
      <UserMenuTrigger
        user={user}
        isOpen={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      />

      {isOpen && (
        <div className={styles.dropdown}>
          <ul className={styles.list}>
            {USER_MENU_ITEMS.map((userLink) => (
              <li key={userLink.href}>
                <UserMenuItem userLink={userLink} onSelect={handleDismiss} />
              </li>
            ))}
            <li>
              <LogoutButton className={styles.logout}>
                <span className={styles.logoutIcon} aria-hidden="true">
                  <Image
                    src="/icons/user-menu/logout.svg"
                    alt=""
                    width={14}
                    height={11}
                  />
                </span>
                Log out
              </LogoutButton>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
