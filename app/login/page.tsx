import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { SignInForm } from "@/components/sign-in-form";

export const metadata: Metadata = {
  title: "Log in — Liinks",
  description: "Sign in to keep editing the page you built on this device.",
};

export default function LoginPage() {
  return (
    <InfoPage
      eyebrow="Log in"
      title="Back to your page."
      lede="Pick up where you left off, change a link, swap a theme, or publish an update. Your draft is stored on this device until you save it to a page."
    >
      <section className="pg-sec">
        <div className="container">
          <div className="login">
            <SignInForm />

            <aside className="login-aside" aria-label="What your account holds">
              <p className="login-aside__kicker">Stay in sync</p>
              <h2 className="login-aside__title">Three things waiting for you</h2>
              <ul className="login-aside__list">
                <li>
                  <span className="login-aside__num">01</span>
                  <span>
                    <b>Your last draft</b>
                    Name, bio, links and theme, exactly as you left them.
                  </span>
                </li>
                <li>
                  <span className="login-aside__num">02</span>
                  <span>
                    <b>Saved themes</b>
                    Anything you tried in the builder stays one tap away.
                  </span>
                </li>
                <li>
                  <span className="login-aside__num">03</span>
                  <span>
                    <b>Published updates</b>
                    Edit a link and republish without starting over.
                  </span>
                </li>
              </ul>
              <a className="login-aside__cta" href="/start">
                Build a new page instead
              </a>
            </aside>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
