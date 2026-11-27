import Button from "@/components/UI/Button/Button";
import styles from "./HomeContactForm.module.scss";
import { submitContactFormHome } from "@/api/contacthome.api";
import useContactForm, { getFieldError } from "@/hooks/useContactForm";
import FormField, { HoneypotField } from "@/components/forms/FormField/FormField";

const initialFormState = {
  full_name: "",
  phone_number: "",
  email: "",
  country: "",
  message: "",
};

// Input length limits (generous; just stops runaway pastes)
const MAX_TEXT = 255;
const MAX_PHONE = 30;
const MAX_MESSAGE = 5000;

const HomeContactForms = () => {
  const {
    formData,
    errors,
    successMessage,
    submitError,
    isPending,
    handleChange,
    handleSubmit,
    honeypot,
  } = useContactForm({
    submitFn: submitContactFormHome,
    initialState: initialFormState,
    successFallback: "Form submitted successfully",
  });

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
          <FormField {...field("full_name")} label="Name" placeholder="Name" maxLength={MAX_TEXT} />

          <FormField {...field("phone_number")} type="tel" label="Phone number" placeholder="Phone Number" maxLength={MAX_PHONE} />

          <FormField {...field("email")} type="email" label="Email address" placeholder="Email Address" maxLength={MAX_TEXT} />

          <FormField {...field("country")} label="Country" placeholder="Country" maxLength={MAX_TEXT} />

          <FormField
            {...field("message")}
            as="textarea"
            rows="4"
            label="Message"
            placeholder="Message"
            maxLength={MAX_MESSAGE}
          />

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            className="w-100"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit"}
          </Button>
        </div>

        <HoneypotField {...honeypot} />
      </form>

      {/* Success message */}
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

export default HomeContactForms;
