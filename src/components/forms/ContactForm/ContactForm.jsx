import Button from "@/components/UI/Button/Button";
import styles from "./ContactForm.module.scss";
import { submitContactForm } from "@/api/contact.api";
import { NavLink } from "react-router-dom";
import useContactForm, { getFieldError } from "@/hooks/useContactForm";
import FormField, { HoneypotField } from "@/components/forms/FormField/FormField";

const Services = [
  "Branding",
  "Development",
  "UI/UX",
  "SEO",
  "Paid Ads",
  "Social Media",
  "PR & Print",
  "E-commerce",
  "GIPHY & Stickers",
  "Merchandising",
  "Creator Launchpad",
];

const initialFormState = {
  full_name: "",
  company_name: "",
  email: "",
  phone_number: "",
  city: "",
  country: "",
  message: "",
  how_we_help: [],
};

// Input length limits (generous; just stops runaway pastes)
const MAX_TEXT = 255;
const MAX_PHONE = 30;
const MAX_MESSAGE = 5000;

const buildPayload = (data) => ({
  ...data,
  how_we_help: data.how_we_help.join(", "),
});

const ContactForm = () => {
  const {
    formData,
    setFormData,
    errors,
    successMessage,
    submitError,
    isPending,
    handleChange,
    handleSubmit,
    honeypot,
  } = useContactForm({
    submitFn: submitContactForm,
    initialState: initialFormState,
    buildPayload,
    successFallback: "Form submitted successfully!",
  });

  // Services toggle
  const toggleServices = (service) => {
    setFormData((prev) => ({
      ...prev,
      how_we_help: prev.how_we_help.includes(service)
        ? prev.how_we_help.filter((s) => s !== service)
        : [...prev.how_we_help, service],
    }));
  };

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange,
    error: getFieldError(errors, name),
    styles,
  });

  return (
    <section className={styles.contactForm}>
      <form onSubmit={handleSubmit}>
        <div className={styles.customFormInputs}>
          <FormField {...field("full_name")} label="Full name" placeholder="Full Name" maxLength={MAX_TEXT} />

          <FormField {...field("email")} type="email" label="Email" placeholder="Email" maxLength={MAX_TEXT} />

          <FormField {...field("phone_number")} type="tel" label="Phone number" placeholder="Phone No." maxLength={MAX_PHONE} />

          <FormField {...field("company_name")} label="Company name" placeholder="Company Name" maxLength={MAX_TEXT} />

          <FormField {...field("city")} label="Province" placeholder="Province" maxLength={MAX_TEXT} />

          <FormField {...field("country")} label="Country" placeholder="Country" maxLength={MAX_TEXT} />

          <FormField
            {...field("message")}
            as="textarea"
            rows="4"
            label="Message"
            placeholder="Message (Tell us briefly what you’re looking to build, improve, or scale)"
            maxLength={MAX_MESSAGE}
          />
        </div>

        {/* Services */}
        <div className={styles.servicesContainer}>
          <h3 className="sub-heading mb-3">How can we help you?</h3>

          <div className="servicesButtonGrid d-flex flex-wrap gap-2">
            {Services.map((service) => (
              <button
                key={service}
                type="button"
                aria-pressed={formData.how_we_help.includes(service)}
                className={`${styles.serviceButton} ${
                  formData.how_we_help.includes(service) ? styles.active : ""
                }`}
                onClick={() => toggleServices(service)}
              >
                {service}
              </button>
            ))}
          </div>

          {getFieldError(errors, "how_we_help") && (
            <p role="alert" className={`${styles.errorText} primary-description mt-2`}>
              {getFieldError(errors, "how_we_help")}
            </p>
          )}
        </div>

        {/* Terms */}
        <div className={styles.tcContainer}>
          <p className="primary-description mb-0">
            By submitting this form, you agree to our{" "}
            <NavLink to="/terms-conditions" className={styles.tcText}>Terms & Conditions</NavLink>
          </p>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-100"
          disabled={isPending || formData.how_we_help.length === 0}
        >
          {isPending ? "Submitting..." : "Submit"}
        </Button>

        <HoneypotField {...honeypot} />
      </form>

      {/* Success */}
      {successMessage && (
        <p role="status" className={`${styles.textSuccess} mt-3 text-center`}>
          {successMessage}
        </p>
      )}

      {/* Network / server failure (no field errors) */}
      {submitError && (
        <p role="alert" className={`${styles.errorText} primary-description mt-3 text-center`}>
          {submitError}
        </p>
      )}
    </section>
  );
};

export default ContactForm;
