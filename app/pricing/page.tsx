import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import {
  PricingComparison,
  PricingFaq,
  PricingPagePlans,
} from "@/components/pricing-page";

export const metadata: Metadata = {
  title: "Pricing — Liinks",
  description:
    "Build your page for free, then pick Starter at $5/month or Pro at $12/month. Both plans start with a 14-day free trial.",
};

export default function PricingPage() {
  return (
    <InfoPage
      eyebrow="Simple, affordable pricing"
      title="One price, no surprises."
      lede="Build for free and stay on the free builder for as long as you like. Take a 14-day trial when you are ready to go live — Starter is $5 a month, Pro is $12, and annual billing gives you two months free."
    >
      <section className="pg-sec" aria-labelledby="plans-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="plans-title">Pick the plan that fits your page</h2>
            <p>
              Every plan includes unlimited links, all eight themes and full
              analytics. Pro adds a custom domain and room for more brands.
            </p>
          </div>
          <PricingPagePlans />
        </div>
      </section>

      <section className="pg-sec pg-sec--tight" aria-labelledby="compare-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="compare-title">Compare every feature</h2>
          </div>
          <PricingComparison />
        </div>
      </section>

      <section className="pg-sec" aria-labelledby="faq-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="faq-title">Billing questions</h2>
          </div>
          <PricingFaq />
        </div>
      </section>
    </InfoPage>
  );
}
