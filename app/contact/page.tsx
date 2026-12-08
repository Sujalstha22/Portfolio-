import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | Sujal Stha",
  description:
    "Get in touch with Sujal Stha via email, LinkedIn, GitHub, or download his resume.",
};

export default function ContactPage() {
  return <ContactClient />;
}
