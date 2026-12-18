import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact The Budget Wedding — send a question about a guide, a budget number, or a 2026 wedding trend.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section>
      <div className="page">
        <span className="script" style={{ fontSize: "1.8rem", color: "var(--plum)" }}>
          we would love to hear from you…
        </span>
        <h1>Contact us</h1>
        <p>
          A question about a guide, a budget number that looks wrong, or a 2026 trend we should
          cover? Send a message to{" "}
          <strong>
            <a href="mailto:jhonskaul527@gmail.com">jhonskaul527@gmail.com</a>
          </strong>{" "}
          or use the form below — it opens your own email app with the message ready, and nothing
          is stored on this page.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
