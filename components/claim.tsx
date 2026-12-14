"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Check, Close } from "./icons";
import { normalizeHandle, validateHandle } from "@/lib/handle";

type Status = "idle" | "loading" | "error";

export function HandleForm({
  defaultHandle = "",
  ctaLabel = "Get started",
  onSuccess,
  autoFocus = false,
  compact = false,
  id,
}: {
  defaultHandle?: string;
  ctaLabel?: string;
  onSuccess: (handle: string) => void;
  autoFocus?: boolean;
  compact?: boolean;
  id?: string;
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [handle, setHandle] = useState(defaultHandle);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (autoFocus) window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [autoFocus]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    const value = normalizeHandle(handle);
    setHandle(value);
    const problem = validateHandle(value);
    if (problem) {
      setError(problem);
      setStatus("error");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setStatus("loading");
    timerRef.current = setTimeout(() => {
      onSuccess(value);
      setStatus("idle");
    }, 700);
  }

  return (
    <form
      className={`start-form${compact ? " start-form--compact" : ""}${
        status === "error" ? " has-error" : ""
      }`}
      onSubmit={submit}
      noValidate
    >
      <div className="start-form__shell">
        <label htmlFor={fieldId} className="sr-only">
          Your Liinks handle
        </label>
        <span className="start-form__prefix" aria-hidden="true">
          liinks.co/
        </span>
        <input
          ref={inputRef}
          id={fieldId}
          value={handle}
          onChange={(event) => {
            setHandle(event.target.value);
            if (error) {
              setError("");
              setStatus("idle");
            }
          }}
          placeholder="yourname"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={30}
          aria-invalid={status === "error"}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          suppressHydrationWarning
        />
        <button type="submit" className="start-form__button">
          {status === "loading" ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Checking
            </>
          ) : (
            ctaLabel
          )}
        </button>
      </div>
      {error ? (
        <p className="start-form__error" id={`${fieldId}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

export function ClaimButton({
  children,
  className,
  detail,
}: {
  children: ReactNode;
  className?: string;
  detail?: { handle?: string; theme?: string; plan?: string };
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("liinks:claim", { detail }));
      }}
    >
      {children}
    </button>
  );
}

type ClaimDetail = { handle?: string; theme?: string; plan?: string };

function setPageInert(dialog: HTMLDialogElement, on: boolean) {
  const parent = dialog.parentElement;
  if (!parent) return;
  for (const el of Array.from(parent.children)) {
    if (el === dialog) continue;
    if (on) {
      if (el.hasAttribute("aria-hidden")) continue;
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("data-claim-muted", "");
    } else if (el.hasAttribute("data-claim-muted")) {
      el.removeAttribute("aria-hidden");
      el.removeAttribute("data-claim-muted");
    }
  }
}

export function ClaimDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [handle, setHandle] = useState("");
  const [theme, setTheme] = useState<string | undefined>();
  const [plan, setPlan] = useState<string | undefined>();
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [copied, setCopied] = useState(false);
  const successRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const open = (event: Event) => {
      const detail = (event as CustomEvent<ClaimDetail>).detail;
      setHandle(detail?.handle ?? "");
      setTheme(detail?.theme);
      setPlan(detail?.plan);
      setStatus(detail?.handle ? "success" : "idle");
      setCopied(false);
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add("modal-open");
      setPageInert(dialog, true);
      if (detail?.handle) {
        window.setTimeout(() => successRef.current?.focus(), 80);
      }
    };
    const onClose = () => {
      document.documentElement.classList.remove("modal-open");
      setPageInert(dialog, false);
    };

    window.addEventListener("liinks:claim", open);
    dialog.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("liinks:claim", open);
      dialog.removeEventListener("close", onClose);
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  function startBuilder(skipClaim = false) {
    const query = new URLSearchParams();
    if (handle) {
      query.set("handle", handle);
      if (skipClaim) query.set("step", "1");
    }
    if (theme) query.set("theme", theme);
    if (plan) query.set("plan", plan);
    dialogRef.current?.close();
    window.location.assign(`/start?${query.toString()}`);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`https://liinks.co/${handle}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="claim-dialog"
      aria-labelledby="claim-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="claim-dialog__top">
        <span className="claim-dialog__badge">Claim your link</span>
        <button
          type="button"
          className="claim-dialog__close"
          onClick={close}
          aria-label="Close claim dialog"
        >
          <Close size={18} />
        </button>
      </div>

      {status === "success" ? (
        <div className="claim-dialog__body" role="status">
          <span className="claim-dialog__tick" aria-hidden="true">
            <Check size={26} />
          </span>
          <h2 id="claim-title">liinks.co/{handle} is available.</h2>
          <p>
            Nice one. Save the link, then build the page behind it with blocks,
            themes and every link you actually use.
          </p>
          <div className="claim-dialog__url">
            <span>liinks.co/</span>
            <strong>{handle}</strong>
            <button type="button" onClick={copyLink}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="claim-dialog__actions">
            <button
              type="button"
              className="btn btn--dark"
              onClick={() => startBuilder()}
              ref={successRef}
            >
              Create my page
            </button>
            <div className="claim-dialog__links">
              <button
                type="button"
                className="link-button"
                onClick={() => startBuilder(true)}
              >
                Continue
              </button>
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setStatus("idle");
                  setHandle("");
                }}
              >
                Try another handle
              </button>
            </div>
          </div>
          <p className="claim-dialog__fine">
            Free to build. 14-day trial when you publish.
          </p>
        </div>
      ) : (
        <div className="claim-dialog__body">
          <h2 id="claim-title">Grab your link before someone else does.</h2>
          <p>
            Pick a handle and we&apos;ll check it. No card, no commitment, about
            a minute to set up.
          </p>
          <HandleForm
            defaultHandle={handle}
            ctaLabel="Check"
            autoFocus
            onSuccess={(value) => {
              setHandle(value);
              setStatus("success");
              window.setTimeout(() => successRef.current?.focus(), 80);
            }}
          />
          <p className="claim-dialog__fine">
            Free to build. 14-day trial when you publish.
          </p>
        </div>
      )}
    </dialog>
  );
}
