"use client";

import Image from "next/image";
import { useState } from "react";
import { Check } from "./icons";
import { ClaimButton } from "./claim";

const COMPETITORS = [
  { id: "linktree", label: "Linktree", path: "linktree" },
  { id: "beacons", label: "Beacons", path: "beacons" },
  { id: "stan-store", label: "Stan Store", path: "stan-store" },
  { id: "later", label: "Later", path: "later" },
  { id: "shorby", label: "Shorby", path: "shorby" },
] as const;

type CompetitorId = (typeof COMPETITORS)[number]["id"];
type Value = boolean | "Enterprise";

const ROWS = [
  { label: "Folder organization", values: [true, false, false, false, false] },
  { label: "Multi-tab navigation", values: [true, false, false, false, false] },
  { label: "Form blocks", values: [true, true, false, false, false] },
  {
    label: "Sync posts from Instagram",
    values: [true, false, false, true, true],
  },
  {
    label: "Section spacing control",
    values: [true, false, false, false, false],
  },
  { label: "Custom domain", values: [true, true, true, false, true] },
  {
    label: "Manage multiple profiles",
    values: [true, false, false, false, true],
  },
  { label: "Custom fonts", values: [true, true, true, true, false] },
  { label: "Background gradients", values: [true, false, false, false, false] },
];

const LIMITED: Record<CompetitorId, Record<string, Value>> = {
  linktree: { "Manage multiple profiles": "Enterprise" },
  beacons: {},
  "stan-store": {},
  later: {},
  shorby: {},
};

export function Compare() {
  const [active, setActive] = useState<CompetitorId>("linktree");
  const index = COMPETITORS.findIndex((item) => item.id === active);
  const competitor = COMPETITORS[index];
  const rows = ROWS.map((row) => {
    const limited = LIMITED[active][row.label];
    return {
      label: row.label,
      value: limited ?? (row.values[index] as Value),
    };
  });
  const score = rows.filter((row) => row.value === true).length;
  const limitedCount = rows.filter((row) => row.value === "Enterprise").length;

  return (
    <div className="compare">
      <div className="compare-tabs" role="tablist" aria-label="Compare Liinks with">
        {COMPETITORS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            className={item.id === active ? "is-active" : undefined}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="compare-grid">
        <div className="compare-art">
          <div className="stack-block stack-block--liinks">
            <Image
              src="/art/stack-liinks.png"
              alt=""
              width={265}
              height={445}
              aria-hidden="true"
            />
            <p>
              Liinks
              <strong>9</strong> of 9
            </p>
          </div>
          <div className="stack-block stack-block--other">
            <Image
              src="/art/stack-chrome.png"
              alt=""
              width={215}
              height={260}
              aria-hidden="true"
            />
            <p>
              {competitor.label}
              <strong>{score}</strong> of 9
              {limitedCount ? <span>+ {limitedCount} limited</span> : null}
            </p>
          </div>
        </div>

        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col">Liinks</th>
                <th scope="col">{competitor.label}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>
                    <span className="tick" role="img" aria-label="Included">
                      <Check size={11} />
                    </span>
                  </td>
                  <td>
                    {row.value === true ? (
                      <span className="tick" role="img" aria-label="Included">
                        <Check size={11} />
                      </span>
                    ) : row.value === "Enterprise" ? (
                      <span className="limited">Enterprise</span>
                    ) : (
                      <span
                        className="tick tick--empty"
                        role="img"
                        aria-label="Not included"
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="compare-actions">
            <ClaimButton className="btn btn--dark">
              Switch from {competitor.label}
            </ClaimButton>
            <a
              className="small-link"
              href={`https://www.liinks.co/compare/${competitor.path}`}
              target="_blank"
              rel="noreferrer"
            >
              See the full Liinks vs {competitor.label} comparison
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
