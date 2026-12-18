import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for The Budget Wedding — what information is collected when you visit and how cookies and Google AdSense work.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <section>
      <div className="page">
        <h1>Privacy Policy</h1>
        <p>
          <strong>Last updated:</strong> December 3, 2026
        </p>
        <p>
          This page explains what information The Budget Wedding collects when you visit, and how it
          is used. We keep it short and in plain words.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Visit data.</strong> Like most websites, we receive standard technical
            information: your browser type, device, the pages you view, and roughly where in the
            world you are visiting from (country level).
          </li>
          <li>
            <strong>Cookies.</strong> This site and its advertising partners use cookies to remember
            simple preferences and to show and measure ads.
          </li>
          <li>
            <strong>Messages you send us.</strong> If you use the contact form, we receive the name,
            email address, and message you type, so we can reply.
          </li>
        </ul>
        <h2>Cookies</h2>
        <p>
          Cookies are small files stored in your browser. They let the site and its advertising
          partners remember that you visited, and show ads that are more relevant to you. You can
          block or delete cookies in your browser settings at any time — the guides, checklists and
          budget tool will still work.
        </p>
        <h2>Advertising</h2>
        <p>
          The Budget Wedding shows ads served by <strong>Google AdSense</strong>. Google and its
          partners may use cookies to show ads based on your visits to this and other websites. This
          is how the site earns money and stays free to read. You can opt out of personalized
          advertising in your{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          , and learn more about how Google uses data at{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            policies.google.com
          </a>
          .
        </p>
        <h2>What we do not do</h2>
        <ul>
          <li>We do not sell your personal information.</li>
          <li>
            We do not run accounts or sign-ups, and we do not ask for passwords, payment details, or
            ID on this site.
          </li>
          <li>We do not knowingly collect information from children under 13.</li>
          <li>
            Search and filters on this site run only in your browser — nothing you type into the
            search box is sent anywhere.
          </li>
        </ul>
        <h2>Your choices</h2>
        <p>
          You can block or delete cookies in your browser settings at any time. If you contacted us
          and want your message deleted, write to us through the{" "}
          <Link href="/contact">contact page</Link> and we will remove it.
        </p>
        <h2>Changes</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new date at the
          top.
        </p>
      </div>
    </section>
  );
}
