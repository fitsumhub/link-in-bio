"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "./icons";

export function Newsletter() {
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  return (
    <form className="newsletter" onSubmit={submit}>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        placeholder="Email address"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (done) setDone(false);
        }}
        required
      />
      <button type="submit" aria-label="Subscribe">
        <ArrowUpRight size={15} />
      </button>
      <p className="sr-only" role="status">
        {done ? "Thanks for subscribing." : ""}
      </p>
      {done ? <span className="newsletter__done">You&apos;re on the list.</span> : null}
    </form>
  );
}
