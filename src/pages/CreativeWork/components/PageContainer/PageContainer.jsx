import { Container } from "react-bootstrap";
import styles from "./PageContainer.module.scss";

/**
 * Bootstrap container whose CONTENT is 1320px wide on large screens, as in the Figma design
 * (the stock container is 1320px including its 12px side padding, i.e. 1296px of content).
 */
const PageContainer = ({ className = "", ...props }) => (
  <Container className={`${styles.container} ${className}`} {...props} />
);

export default PageContainer;
