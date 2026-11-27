import { useState } from "react";
import PageContainer from "../PageContainer/PageContainer";
import CtaButton from "../CtaButton/CtaButton";
import SectionPill from "../SectionPill/SectionPill";
import ReelVideo from "./ReelVideo";
import styles from "./VideoReels.module.scss";

const VideoReels = ({ section }) => {
  const { badge, title, subtitle, description, buttonText, buttonLink, footerText, items } = section;
  const videos = items.filter((item) => item.video);

  // only one reel can have sound at a time
  const [unmutedId, setUnmutedId] = useState(null);
  const toggleSound = (id) => setUnmutedId((current) => (current === id ? null : id));

  return (
    <section className={styles.section}>
      <PageContainer>
        <div className={styles.header}>
          <div className={styles.headline}>
            {badge && <SectionPill tone="dark">{badge}</SectionPill>}
            <h2 className={styles.title}>{title}</h2>
          </div>

          <div className={styles.intro}>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>

        <ul className={styles.videos}>
          {videos.map((video) => (
            <li key={video.id} className={styles.item}>
              <ReelVideo
                src={video.video}
                label={video.title || "Reel"}
                muted={unmutedId !== video.id}
                onToggleMute={() => toggleSound(video.id)}
              />
            </li>
          ))}
        </ul>

        {(footerText || (buttonText && buttonLink)) && (
          <div className={styles.footerRow}>
            {footerText && <p className={styles.footerText}>{footerText}</p>}
            {buttonText && buttonLink && <CtaButton to={buttonLink}>{buttonText}</CtaButton>}
          </div>
        )}
      </PageContainer>
    </section>
  );
};

export default VideoReels;
