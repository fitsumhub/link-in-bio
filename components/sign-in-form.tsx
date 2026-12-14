"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { Chevron } from "./icons";

export function SignInForm() {
  const router = useRouter();
  const emailId = useId();
  const passwordId = useId();
  const emailErrorId = useId();
  const passwordErrorId = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: { email?: string; password?: string } = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Enter a valid email address, like you@studio.com.";
    }
    if (password.length < 6) {
      next.password = "Your password is at least 6 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("loading");
    window.setTimeout(() => {
      setStatus("done");
      router.push("/start");
    }, 550);
  }

  if (status === "done") {
    return (
      <div className="login-card login-card--done">
        <span className="login-card__tick" aria-hidden="true">
          ✓
        </span>
        <h2 className="login-card__title">You are in</h2>
        <p className="login-card__lede">
          Opening your builder with the links and theme you last saved on this
          device.
        </p>
        <p className="login-card__status" role="status">
          Redirecting to the builder…
        </p>
      </div>
    );
  }

  const invalid = Boolean(errors.email || errors.password);

  return (
    <form className="login-card" onSubmit={submit} noValidate>
      <h2 className="login-card__title">Welcome back</h2>
      <p className="login-card__lede">
        Pick up the page you were editing on this device.
      </p>

      {invalid && (
        <p className="login-card__summary" role="alert">
          Check the highlighted fields and try again.
        </p>
      )}

      <div className={`login-field${errors.email ? " is-invalid" : ""}`}>
        <label htmlFor={emailId}>Email</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@studio.com"
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? emailErrorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((value) => ({ ...value, email: undefined }));
          }}
        />
        {errors.email && (
          <p className="login-field__error" id={emailErrorId}>
            {errors.email}
          </p>
        )}
      </div>

      <div className={`login-field${errors.password ? " is-invalid" : ""}`}>
        <label htmlFor={passwordId}>Password</label>
        <div className="login-field__wrap">
          <input
            id={passwordId}
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="At least 6 characters"
            value={password}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? passwordErrorId : undefined}
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((value) => ({ ...value, password: undefined }));
            }}
          />
          <button
            type="button"
            className="login-field__reveal"
            aria-pressed={showPassword}
            aria-controls={passwordId}
            onClick={() => setShowPassword((value) => !value)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && (
          <p className="login-field__error" id={passwordErrorId}>
            {errors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="login-submit"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Signing in…" : "Log in"}
        <Chevron size={14} />
      </button>

      <p className="login-card__note">
        No account yet? <a href="/start">Build your page in a minute</a>.
      </p>
    </form>
  );
}
