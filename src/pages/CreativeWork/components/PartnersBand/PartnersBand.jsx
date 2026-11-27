import Marquee from "react-fast-marquee";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import styles from "./PartnersBand.module.scss";

const PartnersBand = ({ title, logos }) => {
  const reducedMotion = usePrefersReducedMotion();

  if (!logos.length) return null;

  return (
    <section className={styles.band}>
      {title && <h2 className={styles.heading}>{title}</h2>}

      {/* autoFill repeats the list only as often as the screen width needs */}
      <Marquee autoFill speed={50} pauseOnHover play={!reducedMotion}>
        {logos.map((logo) => (
          <div key={logo.id} className={styles.logoBox}>
            <img src={logo.src} alt="" decoding="async" />
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default PartnersBand;
