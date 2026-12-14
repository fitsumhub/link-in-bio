"use client";

import { HandleForm } from "./claim";

export function HomeHandleForm({
  inputId,
  ctaLabel = "Build my page",
}: {
  inputId?: string;
  ctaLabel?: string;
}) {
  return (
    <HandleForm
      id={inputId}
      compact
      ctaLabel={ctaLabel}
      onSuccess={(handle) => {
        window.dispatchEvent(
          new CustomEvent("liinks:claim", { detail: { handle } }),
        );
      }}
    />
  );
}
