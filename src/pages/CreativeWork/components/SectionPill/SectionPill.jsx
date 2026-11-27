import pillIcon from "@/assets/images/creativeWork/pill-icon.svg";
import styles from "./SectionPill.module.scss";

/**
 * The small outlined label above a section headline.
 *  - size "md": icon + text (section labels)    - size "lg": text only (hero badge)
 *  - tone "light" (dark text) or "dark" (white text, for the dark video section)
 */
const SectionPill = ({ children, tone = "light", size = "md", icon = true, uppercase = false }) => {
  const className = [styles.pill, styles[tone], styles[size], uppercase ? styles.upper : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={className}>
      {icon && <img src={pillIcon} alt="" width="16" height="16" className={styles.icon} />}
      <span>{children}</span>
    </span>
  );
};

export default SectionPill;
