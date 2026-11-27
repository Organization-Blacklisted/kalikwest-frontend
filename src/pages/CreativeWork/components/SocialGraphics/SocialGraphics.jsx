import PageContainer from "../PageContainer/PageContainer";
import SectionPill from "../SectionPill/SectionPill";
import MediaFrame from "../MediaFrame/MediaFrame";
import styles from "./SocialGraphics.module.scss";

// "Key Factory   ·   Product branding" (the design keeps three spaces around the dot)
const buildMeta = ({ client, category }) => [client, category].filter(Boolean).join("   ·   ");

const SocialGraphics = ({ section }) => {
  const { badge, title, subtitle, description, items } = section;

  return (
    <section>
      <PageContainer>
        <div className={styles.header}>
          <div className={styles.headline}>
            {badge && <SectionPill>{badge}</SectionPill>}
            <h2 className={styles.title}>{title}</h2>
          </div>

          <div className={styles.intro}>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>

        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.id} className={styles.card}>
              <MediaFrame src={item.image} alt={item.title} ratio="430 / 538" />
              <div className={styles.text}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                {buildMeta(item) && <p className={styles.meta}>{buildMeta(item)}</p>}
              </div>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
};

export default SocialGraphics;
