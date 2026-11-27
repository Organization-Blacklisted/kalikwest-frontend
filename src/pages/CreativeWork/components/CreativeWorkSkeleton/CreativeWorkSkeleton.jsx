import { Container } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import styles from "./CreativeWorkSkeleton.module.scss";

const COLORS = { baseColor: "#e9e8ee", highlightColor: "#f4f3f8", borderRadius: 14 };

// Placeholder with the hero's proportions, tall enough to keep the footer below the fold
const CreativeWorkSkeleton = () => (
  <div className={styles.wrap} aria-busy="true" aria-label="Loading">
    <Container>
      <div className={styles.top}>
        <div className={styles.headline}>
          <Skeleton width={260} height={44} borderRadius={25} baseColor={COLORS.baseColor} highlightColor={COLORS.highlightColor} />
          <Skeleton width="85%" height={72} {...COLORS} />
        </div>
        <Skeleton width="100%" height={110} {...COLORS} />
      </div>
      <div className={styles.cards}>
        <div className={styles.card} style={{ aspectRatio: "424 / 531" }}>
          <Skeleton height="100%" {...COLORS} />
        </div>
        <div className={styles.card} style={{ aspectRatio: "424 / 611" }}>
          <Skeleton height="100%" {...COLORS} />
        </div>
        <div className={styles.card} style={{ aspectRatio: "424 / 531" }}>
          <Skeleton height="100%" {...COLORS} />
        </div>
      </div>
    </Container>
  </div>
);

export default CreativeWorkSkeleton;
