import Button from "@/components/UI/Button/Button";
import styles from "./CtaButton.module.scss";

/** The site Button at the Figma height for this page (52px; the stock button renders 54px). */
const CtaButton = ({ className = "", ...props }) => (
  <Button className={`${styles.cta} ${className}`} {...props} />
);

export default CtaButton;
