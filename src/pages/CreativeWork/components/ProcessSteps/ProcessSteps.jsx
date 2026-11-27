import PageContainer from "../PageContainer/PageContainer";
import blobLeft from "@/assets/images/creativeWork/blob-left.svg";
import blobRight from "@/assets/images/creativeWork/blob-right.svg";
import styles from "./ProcessSteps.module.scss";

// Each icon bounces on a 2s loop, starting 0.35s after the previous one (Figma motion data)
const STAGGER_SECONDS = 0.35;

const ProcessSteps = ({ section }) => {
  const { title, subtitle, description, items } = section;

  return (
    <section className={styles.section}>
      {/* soft background glows (decorative) */}
      <div className={styles.blobLeft} aria-hidden="true">
        <img src={blobLeft} alt="" />
      </div>
      <div className={styles.blobRight} aria-hidden="true">
        <img src={blobRight} alt="" />
      </div>

      <PageContainer className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.lead}>
            {subtitle && <span className={styles.leadLine}>{subtitle}</span>}
            {description}
          </p>
        </div>

        <ol className={styles.steps}>
          {items.map((step, index) => (
            <li key={step.id} className={styles.step}>
              <img
                src={step.image}
                alt=""
                width="120"
                height="120"
                className={styles.icon}
                style={{ "--delay": `${index * STAGGER_SECONDS}s` }}
              />
              <div className={styles.stepText}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
};

export default ProcessSteps;
