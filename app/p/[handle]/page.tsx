"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PageBody } from "@/components/page-preview";
import { normalizeHandle } from "@/lib/handle";
import { readPage, type BuiltPage } from "@/lib/page-store";
import "../../builder.css";

export default function PublicPage() {
  const params = useParams<{ handle: string }>();
  const handle = normalizeHandle(
    typeof params.handle === "string" ? params.handle : "",
  );
  const [page, setPage] = useState<BuiltPage | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPage(readPage(handle));
    setReady(true);
  }, [handle]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (!ready) {
    return (
      <div className="pub pub--loading" aria-busy="true">
        <div className="pub__card" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="pub">
        <main className="pub__empty">
          <p className="bld-kicker">liinks.co/{handle || "yourname"}</p>
          <h1>This page is not on this device yet.</h1>
          <p>
            Nobody has built liinks.co/{handle || "yourname"} on this device yet.
            Build this page in about a minute: claim the link, pick a look,
            publish.
          </p>
          <div className="pub__actions">
            <Link className="bld-btn bld-btn--ink" href={`/start?handle=${handle}`}>
              Build my page
            </Link>
            <Link className="bld-btn bld-btn--ghost" href="/">
              Back to Liinks
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="pub">
      <header className="pub__bar">
        <Link className="pub__brand" href="/">
          liinks<span>.</span>
        </Link>
        <p className="pub__addr">liinks.co/{page.handle}</p>
        <div className="pub__tools">
          <button type="button" onClick={copy} className="pub__tool">
            {copied ? "Copied" : "Copy link"}
          </button>
          <Link className="pub__tool pub__tool--ink" href={`/start?handle=${page.handle}&theme=${page.theme}&step=2`}>
            Edit page
          </Link>
        </div>
      </header>
      <main className="pub__stage">
        <PageBody page={page} />
      </main>
      <footer className="pub__fine">
        Made with Liinks ·{" "}
        <Link href="/start">build yours</Link>
      </footer>
    </div>
  );
}
