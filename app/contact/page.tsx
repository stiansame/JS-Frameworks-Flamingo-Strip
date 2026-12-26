import type { Metadata } from "next";
import { ContactForm } from "@/features/contact/ContactForm";

export const metadata: Metadata = { title: "Contact" };

// "/contact": the form runs in the browser, so ContactForm does the rest.
export default function ContactPage() {
  return <ContactForm />;
}
