"use client";

import { useState } from "react";
import { ClaimButton } from "./claim";
import { Check } from "./icons";

const STARTER = [
  "Unlimited blocks and socials",
  "Custom liinks.co URL",
  "Advanced styling & themes",
  "Analytics & integrations",
  "Multi-tab navigation",
  "QR codes",
];

const PRO = [
  "Everything in Starter",
  "Manage multiple profiles",
  "Custom domains",
  "Link directly to tabs",
  "Custom social share previews",
  "Beta features, like AI Chat",
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="pricing-box">
      <div className="pricing-head">
        <h2>Simple, affordable pricing</h2>
        <p>Build for free. Start a 14-day free trial when you go live.</p>
      </div>

      <div className="billing-toggle" role="group" aria-label="Billing period">
        <button
          type="button"
          className={!annual ? "is-active" : undefined}
          aria-pressed={!annual}
          onClick={() => setAnnual(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          className={annual ? "is-active" : undefined}
          aria-pressed={annual}
          onClick={() => setAnnual(true)}
        >
          Annual
          <span>2 months free</span>
        </button>
      </div>

      <div className="plan-card">
        <article className="plan">
          <div className="plan__head">
            <h3>Starter</h3>
            <span className="plan__badge">Most Popular</span>
          </div>
          <p className="plan__price">
            <strong>${annual ? 4 : 5}</strong>
            <span>/month</span>
          </p>
          <p className="plan__small">Includes 1 profile</p>
          <p className="plan__save">
            {annual ? "Billed $48/year" : "Save $12/year with annual billing"}
          </p>
          <p className="plan__desc">
            Everything you need to build a beautiful, powerful page.
          </p>
          <ul className="plan__list">
            {STARTER.map((feature) => (
              <li key={feature}>
                <span>
                  <Check size={11} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <ClaimButton className="btn btn--dark plan__cta">
            Try Free For 14 Days
          </ClaimButton>
        </article>

        <article className="plan">
          <div className="plan__head">
            <h3>Pro</h3>
          </div>
          <p className="plan__price">
            <strong>${annual ? 10 : 12}+</strong>
            <span>/month</span>
          </p>
          <p className="plan__small">Includes 5 profiles · add packs as you grow</p>
          <p className="plan__save">
            {annual ? "Billed $120/year" : "Save $24/year with annual billing"}
          </p>
          <p className="plan__desc">
            For creators and teams managing multiple profiles and brands.
          </p>
          <ul className="plan__list">
            {PRO.map((feature) => (
              <li key={feature}>
                <span>
                  <Check size={11} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <ClaimButton className="btn btn--outline plan__cta">
            Try Free For 14 Days
          </ClaimButton>
        </article>
      </div>

      <a
        className="small-link pricing-box__link"
        href="https://www.liinks.co/pricing"
        target="_blank"
        rel="noreferrer"
      >
        Compare all plan features
      </a>
    </div>
  );
}
