import backdrop from "@/assets/images/creativeWork/card-backdrop.png";
import styles from "./MediaFrame.module.scss";

/**
 * Rounded artwork tile used by the hero and the social-graphics grid.
 * `ratio` is "width / height" so the box keeps its shape (and reserves its space) before the
 * image arrives. `priority` = above the fold: load immediately instead of lazily.
 */
const MediaFrame = ({ src, alt = "", ratio = "4 / 5", priority = false, className = "" }) => (
  <div
    className={`${styles.frame} ${className}`}
    style={{ aspectRatio: ratio, backgroundImage: `url(${backdrop})` }}
  >
    <img
      src={src}
      alt={alt}
      className={styles.image}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchpriority: "high" } : {})}
    />
  </div>
);

export default MediaFrame;
