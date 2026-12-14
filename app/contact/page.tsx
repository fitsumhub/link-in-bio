import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Contact — Liinks",
  description:
    "Ask about a plan, a migration or a custom domain. A human replies within one working day.",
};

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contact"
      title="Talk to a person."
      lede="Questions about a plan, moving from another tool, or a custom domain? Send a note and a human on the support team replies within one working day."
    >
      <section className="pg-sec">
        <div className="container">
          <div className="pg-sec__head">
            <h2>Send us a message</h2>
          </div>
          <div className="pg-grid" style={{ alignItems: "start" }}>
            <ContactForm />

            <div className="pg-card">
              <h3>Faster answers</h3>
              <p>
                Most questions are covered in the guides: themes, tabs, custom
                domains and moving your links across.
              </p>
              <a href="/resources">Read the guides</a>
            </div>

            <div className="pg-card">
              <h3>Support hours</h3>
              <p>
                Monday to Friday, 9am to 6pm UK time. We read every message in
                order, including the ones sent at the weekend.
              </p>
              <a href="/pricing">Check what your plan includes</a>
            </div>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
