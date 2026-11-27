import { useMemo } from "react";
import DOMPurify from "dompurify";
import styles from "./legal.module.scss";

const LegalSection = ({ content }) => {
  // CMS-supplied HTML: sanitise before injecting into the DOM.
  const safeContent = useMemo(
    () => DOMPurify.sanitize(content ?? ""),
    [content]
  );

  return (
    <section className="legalContentSection">
      <div
        className={styles.legalContent}
        dangerouslySetInnerHTML={{ __html: safeContent }}
      />
    </section>
  );
};

export default LegalSection;
