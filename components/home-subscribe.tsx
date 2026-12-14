"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "./icons";

export function HomeSubscribe() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    try {
      window.localStorage.setItem("liinks.newsletter.v1", email.trim());
    } catch {
      // storage can be unavailable; still confirm the subscription
    }
    setDone(true);
  }

  if (done) {
    return (
      <p className="hp-subscribe__done" role="status">
        You&apos;re on the list — one email a month, no noise.
      </p>
    );
  }

  return (
    <>
      <form className="hp-subscribe" onSubmit={submit} noValidate>
        <label className="sr-only" htmlFor="hp-email">
          Email address
        </label>
        <input
          id="hp-email"
          type="email"
          name="email"
          placeholder="Email address"
          suppressHydrationWarning
          value={email}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "hp-email-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
        />
        <button type="submit" aria-label="Subscribe">
          <ArrowUpRight size={16} />
        </button>
      </form>
      {error && (
        <p className="hp-subscribe__error" id="hp-email-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
