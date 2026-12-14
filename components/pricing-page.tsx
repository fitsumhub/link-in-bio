"use client";

import { useState } from "react";
import { ClaimButton } from "./claim";
import { Check } from "./icons";

const STARTER = [
  "Unlimited links, blocks and socials",
  "Custom liinks.co URL",
  "Eight themes and every font",
  "Built-in analytics",
  "Tabs and folders",
  "QR code for your page",
];

const PRO = [
  "Everything in Starter",
  "Custom domain",
  "Manage up to five profiles",
  "Link straight to a tab",
  "Custom social share previews",
  "Early access to new blocks",
];

const COMPARE: Array<[string, boolean, boolean]> = [
  ["Links, photos and video blocks", true, true],
  ["Theme and font customisation", true, true],
  ["Page views and click analytics", true, true],
  ["Remove Liinks badge", true, true],
  ["Custom domain", false, true],
  ["Multiple profiles", false, true],
  ["Link directly to tabs", false, true],
  ["Priority support", false, true],
];

const FAQS = [
  {
    q: "Is there a free plan?",
    a: "You can build your whole page for free and keep editing it for as long as you like. When you are ready to publish, both plans start with a 14-day free trial, then $5 or $12 a month depending on the plan you pick.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes. Move between Starter and Pro at any time from your account. Upgrades are prorated, and downgrades take effect at the end of the current billing period.",
  },
  {
    q: "What happens when the trial ends?",
    a: "Nothing breaks. Your page stays live for 7 days while we ask you to pick a plan, then it is paused until you do. You never lose the links you added.",
  },
  {
    q: "Do you offer annual billing?",
    a: "Yes. Pay for a year up front and get two months free: $48 a year for Starter, $120 a year for Pro.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes, in two clicks from your account. Your page stays live until the end of the period you already paid for.",
  },
];

export function PricingPagePlans() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div className="pg-billing" role="group" aria-label="Billing period">
        <button
          type="button"
          aria-pressed={!annual}
          onClick={() => setAnnual(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          aria-pressed={annual}
          onClick={() => setAnnual(true)}
        >
          Annual · 2 months free
        </button>
      </div>

      <div className="pg-plans">
        <article className="pg-plan">
          <div className="pg-plan__head">
            <h2>Starter</h2>
            <span className="pg-plan__badge">Most popular</span>
          </div>
          <p className="pg-plan__price">
            ${annual ? 4 : 5}
            <span>/month</span>
          </p>
          <p className="pg-plan__note">
            {annual ? "Billed $48 a year" : "One profile · billed monthly"}
          </p>
          <ul>
            {STARTER.map((item) => (
              <li key={item}>
                <Check size={13} />
                {item}
              </li>
            ))}
          </ul>
          <ClaimButton className="pg-btn pg-btn--ink">
            Start 14-day trial
          </ClaimButton>
        </article>

        <article className="pg-plan pg-plan--pro">
          <div className="pg-plan__head">
            <h2>Pro</h2>
          </div>
          <p className="pg-plan__price">
            ${annual ? 10 : 12}
            <span>/month</span>
          </p>
          <p className="pg-plan__note">
            {annual ? "Billed $120 a year" : "Five profiles · billed monthly"}
          </p>
          <ul>
            {PRO.map((item) => (
              <li key={item}>
                <Check size={13} />
                {item}
              </li>
            ))}
          </ul>
          <ClaimButton className="pg-btn pg-btn--blue">
            Start 14-day trial
          </ClaimButton>
        </article>
      </div>
    </>
  );
}

export function PricingComparison() {
  return (
    <div className="pg-table-wrap">
      <table className="pg-table">
        <caption className="pg-sr-only" hidden>
          Feature comparison between Starter and Pro
        </caption>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Starter</th>
            <th scope="col">Pro</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map(([feature, starter, pro]) => (
            <tr key={feature}>
              <th scope="row">{feature}</th>
              <td>
                {starter ? (
                  <span className="yes">Included</span>
                ) : (
                  <span className="no">—</span>
                )}
              </td>
              <td>
                {pro ? (
                  <span className="yes">Included</span>
                ) : (
                  <span className="no">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PricingFaq() {
  return (
    <div className="pg-faq">
      {FAQS.map((faq) => (
        <details key={faq.q}>
          <summary>{faq.q}</summary>
          <p>{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
