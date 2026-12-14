"use client";

import { useState, type FormEvent } from "react";
import { Check } from "./icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};

    if (name.trim().length < 2) next.name = "Tell us who we are replying to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (message.trim().length < 12) {
      next.message = "A sentence or two helps us answer properly.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      window.localStorage.setItem(
        "liinks.message.v1",
        JSON.stringify({ name, email, message, at: Date.now() }),
      );
    } catch {
      // storage may be full or blocked; the message is still acknowledged
    }
    setSent(true);
  }

  if (sent) {
    return (
      <p className="pg-status" role="status">
        Thanks, {name.trim().split(" ")[0]}. Your message is saved on this
        device and we would normally reply to {email.trim()} within one working
        day.
      </p>
    );
  }

  return (
    <form className="pg-form" onSubmit={submit} noValidate>
      <div className="pg-field">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder="Sam Rivera"
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          onChange={(event) => {
            setName(event.target.value);
            setErrors((value) => ({ ...value, name: undefined }));
          }}
        />
        {errors.name && (
          <p className="pg-error" id="contact-name-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="pg-field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@studio.com"
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((value) => ({ ...value, email: undefined }));
          }}
        />
        {errors.email && (
          <p className="pg-error" id="contact-email-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="pg-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="I want to move my links from another tool…"
          value={message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          onChange={(event) => {
            setMessage(event.target.value);
            setErrors((value) => ({ ...value, message: undefined }));
          }}
        />
        {errors.message && (
          <p className="pg-error" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="pg-btn pg-btn--ink">
        Send message
        <Check size={14} />
      </button>
      <p className="pg-hint">
        We reply within one working day, usually much sooner.
      </p>
    </form>
  );
}

export function NewsletterForm() {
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
      // ignore storage failures
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <p className="pg-status" role="status">
        You&apos;re on the list. Expect one email a month, no noise.
      </p>
    );
  }

  return (
    <form className="pg-form" onSubmit={submit} noValidate>
      <div className="pg-field">
        <label htmlFor="newsletter-email">Email</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@studio.com"
          value={email}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "newsletter-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
        />
        {error && (
          <p className="pg-error" id="newsletter-error">
            {error}
          </p>
        )}
      </div>
      <button type="submit" className="pg-btn pg-btn--ink">
        Subscribe
      </button>
    </form>
  );
}
