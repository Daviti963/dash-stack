import styles from "./layout.module.css";
import Sidebar from "@/src/components/layout/Sidebar/Sidebar";
import Header from "@/src/components/layout/Header/Header";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <Header />
      </div>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
