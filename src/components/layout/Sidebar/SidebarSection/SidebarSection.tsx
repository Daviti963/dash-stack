import styles from './SidebarSection.module.css';
import type { NavSection } from "@/src/types/navigation";
import SidebarLink from "../SidebarLink/SidebarLink";
type SidebarSectionProps = {
  section: NavSection;
};

export default function SidebarSection({ section }: SidebarSectionProps) {
  return (
    <div className={styles.section}>
      {section.title && <p>{section.title}</p>}

      <ul>
        {section.items.map((item) => (
          <li key={item.href}>
            <SidebarLink item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
