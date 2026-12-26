"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { AlertIcon } from "@/components/ui/icons";
import { SuccessMessage } from "@/components/ui/SuccessMessage";
import {
  contactSchema,
  type ContactValues,
} from "@/features/contact/contactSchema";

const FIELDS = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
] as const;

// The Send button disappears with the form, so keyboard focus moves to the success heading.
function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

// The contact form, replaced by a success message once the message is sent.
// contactSchema holds the rules. Errors show after the first attempt to send.
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitted, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  // Only runs when every field is valid. Netlify Forms knows the form from public/__forms.html.
  async function onSubmit(values: ContactValues) {
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "contact", ...values }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
    } catch {
      setError("root", {
        message: "Could not send the message. Please try again.",
      });
    }
  }

  if (isSubmitSuccessful) {
    return (
      <SuccessMessage title="Message received." headingRef={focusHeading}>
        <p>
          The manager will get back to you. <br />
          Probably... <br />
          The form has been cleared.
        </p>
      </SuccessMessage>
    );
  }

  return (
    <section aria-labelledby="contact-title" className="page-container py-6">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto flex max-w-120 flex-col gap-4"
      >
        <h1 id="contact-title" className="font-heading text-h2">
          Talk to the manager
        </h1>
        <p hidden>
          <label>
            Leave this empty: <input {...register("bot-field")} />
          </label>
        </p>
        {FIELDS.map(({ name, label, ...inputProps }) => {
          const error = errors[name]?.message;
          const validBorder = isSubmitted ? "border-ok" : "border-line";
          const fieldProps = {
            ...register(name),
            id: name,
            required: true,
            "aria-invalid": Boolean(error),
            "aria-describedby": error && `${name}-error`,
            className: `w-full rounded-lg border-2 bg-sunk px-3 py-2.5 ${error ? "border-err" : validBorder}`,
          };

          return (
            <div key={name}>
              <label htmlFor={name} className="mb-1.5 block font-bold">
                {label}
              </label>
              {name === "message" ? (
                <textarea rows={4} {...fieldProps} />
              ) : (
                <input {...inputProps} {...fieldProps} />
              )}
              {error && (
                <p
                  id={`${name}-error`}
                  className="mt-1.5 flex items-center gap-1.5 text-small text-err"
                >
                  <AlertIcon className="size-4 shrink-0" />
                  {error}
                </p>
              )}
            </div>
          );
        })}
        {errors.root && <ErrorMessage>{errors.root.message}</ErrorMessage>}
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-11 rounded-lg bg-primary px-5 text-label font-bold text-on-primary shadow-glow"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => reset()}
            className="min-h-11 rounded-lg border-2 border-link px-5 text-label font-bold text-link hover:bg-surface"
          >
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
}
