import PageContainer from "../PageContainer/PageContainer";
import { NavLink } from "react-router-dom";
import CtaButton from "../CtaButton/CtaButton";
import exploreArrow from "@/assets/images/creativeWork/explore-arrow.svg";
import SectionPill from "../SectionPill/SectionPill";
import MediaFrame from "../MediaFrame/MediaFrame";
import styles from "./CreativeHero.module.scss";

// the middle artwork is taller than its neighbours (Figma: 424x531 / 424x611 / 424x531)
const CARD_RATIOS = ["424 / 531", "424 / 611", "424 / 531"];

const CreativeHero = ({ hero }) => {
  const { badge, title, description, buttonText, buttonLink, footerText, linkText, linkUrl, items } = hero;

  return (
    <section className={styles.hero}>
      <PageContainer>
        <div className={styles.top}>
          <div className={styles.headline}>
            {badge && (
              <SectionPill size="lg" icon={false} uppercase>
                {badge}
              </SectionPill>
            )}
            <h1 className={styles.title}>{title}</h1>
          </div>

          <div className={styles.intro}>
            {description && <p className={styles.description}>{description}</p>}
            {buttonText && buttonLink && <CtaButton to={buttonLink}>{buttonText}</CtaButton>}
          </div>
        </div>

        <ul className={styles.cards}>
          {items.map((item, index) => (
            <li key={item.id} className={styles.card} style={{ aspectRatio: CARD_RATIOS[index] ?? CARD_RATIOS[0] }}>
              <MediaFrame src={item.image} alt={item.title} ratio="auto" priority className={styles.frame} />
            </li>
          ))}
        </ul>

        {(footerText || (linkText && linkUrl)) && (
          <div className={styles.footerRow}>
            {footerText && <p className={styles.footerText}>{footerText}</p>}
            {linkText && linkUrl && (
              <NavLink to={linkUrl} className={styles.exploreLink}>
                {linkText}
                <img src={exploreArrow} alt="" width="4" height="12" />
              </NavLink>
            )}
          </div>
        )}
      </PageContainer>
    </section>
  );
};

export default CreativeHero;
