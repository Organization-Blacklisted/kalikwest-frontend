import signature from "@/assets/images/logos/kalikwest-signature.svg";
import styles from "./ClosingCta.module.scss";

/** "Good Energy. Great Work." card with the Kalikwest signature (text comes from the API). */
const ClosingCta = ({ title, signatureAlt = "Kalikwest" }) => (
  <section>
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.signature}>
        <img src={signature} alt={signatureAlt} width="150" height="65" />
      </div>
    </div>
  </section>
);

export default ClosingCta;
