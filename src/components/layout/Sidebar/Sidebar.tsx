import styles from "./Sidebar.module.css";
import { NAV_SECTIONS } from "@/src/constants/navigation";
import SidebarSection from "./SidebarSection/SidebarSection";

export default function Sidebar() {
  return (
    <aside className={styles.aside}>
      <nav aria-label="Sidebar navigation">
        {NAV_SECTIONS.map((section, index) => (
          <SidebarSection
            key={section.title ?? `section-${index}`}
            section={section}
          />
        ))}
      </nav>
    </aside>
  );
}
