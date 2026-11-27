import PageContainer from "../PageContainer/PageContainer";
import CtaButton from "../CtaButton/CtaButton";
import { HoneypotField } from "@/components/forms/FormField/FormField";
import useContactForm, { getFieldError } from "@/hooks/useContactForm";
import { submitCreativeEnquiry } from "@/api/creativeWork.api";
import fallbackFounder from "@/assets/images/logos/founder-lg.webp";
import SectionPill from "../SectionPill/SectionPill";
import EnquiryField from "./EnquiryField";
import {
  FIELD,
  INITIAL_STATE,
  SERVICE_OPTIONS,
  FOUNDER_CARD,
  DEFAULT_CONSENT_TEXT,
  MAX_LENGTH,
  validateEnquiry,
  buildEnquiryPayload,
} from "./enquiry.config";
import styles from "./EnquirySection.module.scss";

const SUCCESS_MESSAGE = "Thank you! We've received your enquiry and will be in touch shortly.";

const EnquirySection = ({ section }) => {
  const { badge, title, description, buttonText, image, cardTitle, cardSubtitle, consentText } = section;

  const { formData, errors, successMessage, submitError, isPending, handleChange, handleSubmit, honeypot } =
    useContactForm({
      submitFn: submitCreativeEnquiry,
      initialState: INITIAL_STATE,
      buildPayload: buildEnquiryPayload,
      successFallback: SUCCESS_MESSAGE,
      validate: validateEnquiry,
    });

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange,
    error: getFieldError(errors, name),
  });

  // server errors for a field the form does not show would otherwise vanish silently
  const knownFields = Object.values(FIELD);
  const otherErrors = Object.keys(errors)
    .filter((key) => !knownFields.includes(key))
    .map((key) => getFieldError(errors, key))
    .filter(Boolean);

  const serviceError = getFieldError(errors, FIELD.service);
  const consentError = getFieldError(errors, FIELD.consent);

  return (
    <section className={styles.section}>
      <PageContainer>
        <div className={styles.layout}>
          {/* ---------- left: intro + founder card ---------- */}
          <div className={styles.intro}>
            <div className={styles.introText}>
              {badge && <SectionPill uppercase>{badge}</SectionPill>}
              <h2 className={styles.title}>{title}</h2>
              {description && <p className={styles.description}>{description}</p>}
            </div>

            <div className={styles.card}>
              <span className={styles.founderFrame}>
                <img
                  src={image || fallbackFounder}
                  alt="Kalikwest founder"
                  width="126"
                  height="126"
                  className={styles.founder}
                  // tiny (~27 KB) and far down the page: fetch it early but at low priority,
                  // so the ring is never an empty circle when the visitor scrolls here
                  loading="eager"
                  fetchpriority="low"
                  decoding="async"
                />
              </span>
              <p className={styles.cardHeading}>{cardTitle || FOUNDER_CARD.heading}</p>
              <p className={styles.cardTagline}>{cardSubtitle || FOUNDER_CARD.tagline}</p>
            </div>
          </div>

          {/* ---------- right: the form ---------- */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <EnquiryField {...field(FIELD.name)} label="Your name" placeholder="Full name" maxLength={MAX_LENGTH.text} />
            <EnquiryField
              {...field(FIELD.phone)}
              type="tel"
              label="Phone Number"
              placeholder="+91 "
              maxLength={MAX_LENGTH.phone}
            />
            <EnquiryField
              {...field(FIELD.email)}
              type="email"
              label="Work Email"
              placeholder="you@company.com"
              maxLength={MAX_LENGTH.text}
            />

            <fieldset className={styles.services}>
              <legend className={styles.servicesLabel}>What can we help you create? *</legend>
              <div className={styles.chips}>
                {SERVICE_OPTIONS.map((option) => (
                  <label key={option} className={styles.chip}>
                    <input
                      type="radio"
                      name={FIELD.service}
                      value={option}
                      checked={formData[FIELD.service] === option}
                      onChange={handleChange}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {serviceError && (
                <p role="alert" className={styles.error}>
                  {serviceError}
                </p>
              )}
            </fieldset>

            <EnquiryField
              {...field(FIELD.budget)}
              label="Estimated project budget"
              placeholder="select a budget range"
              maxLength={MAX_LENGTH.text}
            />
            <EnquiryField
              {...field(FIELD.country)}
              label="Country"
              placeholder="Select country below"
              maxLength={MAX_LENGTH.text}
            />
            <EnquiryField
              {...field(FIELD.message)}
              as="textarea"
              rows={2}
              label="Tell us about your project"
              placeholder="Your goals, ideas and anything we should know......"
              maxLength={MAX_LENGTH.message}
            />

            <div className={styles.consentWrap}>
              <label className={styles.consent}>
                <input
                  type="checkbox"
                  name={FIELD.consent}
                  checked={formData[FIELD.consent]}
                  onChange={handleChange}
                  aria-invalid={consentError ? true : undefined}
                />
                <span>{consentText || DEFAULT_CONSENT_TEXT} *</span>
              </label>
              {consentError && (
                <p role="alert" className={styles.error}>
                  {consentError}
                </p>
              )}
            </div>

            <CtaButton type="submit" className={styles.submit}>
              {isPending ? "Submitting..." : buttonText || "Submit"}
            </CtaButton>

            <HoneypotField {...honeypot} />

            {successMessage && (
              <p role="status" className={styles.success}>
                {successMessage}
              </p>
            )}
            {(submitError || otherErrors.length > 0) && (
              <p role="alert" className={styles.error}>
                {submitError || otherErrors.join(" ")}
              </p>
            )}
          </form>
        </div>
      </PageContainer>
    </section>
  );
};

export default EnquirySection;
