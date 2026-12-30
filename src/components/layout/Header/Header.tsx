import styles from "./Header.module.css";
import Link from "next/link";
import Logo from "../../ui/Logo/Logo";
import SearchInput from "../../ui/SearchInput/SearchInput";
import NotificationMenu from "@/src/features/notifications/components/NotificationMenu/NotificationMenu";
import { NOTIFICATOINS } from "@/src/mocks/notification";
import { USER_PROFILE } from "@/src/mocks/user";
import UserMenu from "@/src/features/user/components/UserMenu/UserMenu";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Logo />
      </Link>
      <SearchInput
        aria-label="Search"
        placeholder="Search"
        className={styles.inputWrapper}
      />
      <div className={styles.actions}>
        <NotificationMenu notifications={NOTIFICATOINS} />
        <UserMenu user={USER_PROFILE}/>
      </div>
    </header>
  );
}
