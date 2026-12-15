import styles from "./ContactInfo.module.css";
import type { ReactNode } from "react";
import LocationIcon from "@/src/components/ui/Icons/LocationIcon";
import PhoneIcon from "@/src/components/ui/Icons/PhoneIcon";
import ClockIcon from "@/src/components/ui/Icons/ClockIcon";
import { CONTACT_INFO } from "../../constants/contact";
import type { ContactInfoItem } from "../../types/contact";

const ICONS: Record<ContactInfoItem["id"], ReactNode> = {
  address: <LocationIcon />,
  phone: <PhoneIcon />,
  hours: <ClockIcon />,
};

export default function ContactInfo() {
  return (
    <address className={styles.contactInfo}>
      <ul className={styles.list}>
        {CONTACT_INFO.map((item) => (
          <li key={item.id} className={styles.item}>
            <span className={styles.icon}>{ICONS[item.id]}</span>
            <div>
              <h3 className={styles.title}>{item.title}</h3>
              {item.lines.map((line) => (
                <p key={line} className={styles.text}>
                  {line}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </address>
  );
}
