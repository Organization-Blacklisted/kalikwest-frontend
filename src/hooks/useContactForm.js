import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";

export const GENERIC_SUBMIT_ERROR =
  "Something went wrong while sending your message. Please try again in a moment.";

/**
 * Returns the first message for a field from a server `errors` object, or null.
 * Handles Laravel-style arrays (["msg"]) as well as a plain string, and ignores
 * anything else, so a surprising payload can never render garbage.
 */
export const getFieldError = (errors, name) => {
  const entry = errors?.[name];
  const message = Array.isArray(entry) ? entry[0] : entry;
  return typeof message === "string" && message ? message : null;
};

/**
 * Shared state + submit logic for the contact forms.
 *
 * @param submitFn        api function that POSTs the payload
 * @param initialState    object with every field's initial value (keep it a module-level constant)
 * @param buildPayload    optional (formData) => payload; defaults to a copy of formData
 * @param successFallback text shown when the server returns no `success_message`
 */
const useContactForm = ({
  submitFn,
  initialState,
  buildPayload = (data) => ({ ...data }),
  successFallback = "Form submitted successfully!",
  // optional (formData) => ({ field: "message" } | null): runs before anything is sent
  validate,
}) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const inFlight = useRef(false);

  const { mutate, isPending } = useMutation({
    mutationFn: submitFn,
    retry: 0,
  });

  // Clear a field's error (and any stale success/failure banner) as soon as the user edits it
  const clearFieldFeedback = (name) => {
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (successMessage) setSuccessMessage("");
    if (submitError) setSubmitError("");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // checkboxes carry a boolean, everything else the typed/selected string
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    clearFieldFeedback(name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ignore double clicks while a request is in flight. `isPending` updates a tick late,
    // so a ref gives a synchronous guard for clicks that land in the same tick.
    if (isPending || inFlight.current) return;

    setErrors({});
    setSuccessMessage("");
    setSubmitError("");

    // A filled honeypot means a bot: pretend it worked, send nothing.
    if (honeypot) {
      setSuccessMessage(successFallback);
      setFormData(initialState);
      setHoneypot("");
      return;
    }

    const found = validate ? validate(formData) : null;
    if (found && Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    inFlight.current = true;
    mutate(buildPayload(formData), {
      onSettled: () => {
        inFlight.current = false;
      },
      onSuccess: (response) => {
        setSuccessMessage(response?.data?.success_message || successFallback);
        setFormData(initialState);
      },
      onError: (err) => {
        const fieldErrors = err?.response?.data?.errors;
        if (fieldErrors && typeof fieldErrors === "object" && Object.keys(fieldErrors).length > 0) {
          setErrors(fieldErrors);
        } else {
          // Server/network failure with no field errors: tell the user instead of failing silently
          setSubmitError(GENERIC_SUBMIT_ERROR);
        }
      },
    });
  };

  return {
    formData,
    setFormData,
    errors,
    successMessage,
    submitError,
    isPending,
    handleChange,
    clearFieldFeedback,
    handleSubmit,
    honeypot: { value: honeypot, onChange: (e) => setHoneypot(e.target.value) },
  };
};

export default useContactForm;
