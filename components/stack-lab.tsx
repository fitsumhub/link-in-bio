"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Camera,
  Check,
  Close,
  LinkChain,
  Star,
  YouTube,
} from "./icons";

type BlockKind = "link" | "photo" | "video" | "shop";

type Block = { id: number; kind: BlockKind; label: string };

const KINDS: Record<BlockKind, { name: string; Icon: typeof LinkChain }> = {
  link: { name: "Link", Icon: LinkChain },
  photo: { name: "Photo", Icon: Camera },
  video: { name: "Video", Icon: YouTube },
  shop: { name: "Shop", Icon: Star },
};

const KIND_ORDER: BlockKind[] = ["link", "photo", "video", "shop"];

type Theme = {
  id: string;
  name: string;
  bg: string;
  ink: string;
  fill: string;
  fillText: string;
  line: string;
};

const THEMES: Theme[] = [
  {
    id: "loud",
    name: "Loud",
    bg: "#ffd84d",
    ink: "#14110f",
    fill: "#2b44ff",
    fillText: "#ffffff",
    line: "rgba(20, 17, 15, 0.9)",
  },
  {
    id: "ink",
    name: "Ink",
    bg: "#14110f",
    ink: "#fff7e6",
    fill: "#ffd84d",
    fillText: "#14110f",
    line: "rgba(255, 247, 230, 0.3)",
  },
  {
    id: "lilac",
    name: "Lilac",
    bg: "#e9e5ff",
    ink: "#191433",
    fill: "#5a3ff0",
    fillText: "#ffffff",
    line: "rgba(25, 20, 51, 0.24)",
  },
  {
    id: "cream",
    name: "Cream",
    bg: "#fff6e6",
    ink: "#14110f",
    fill: "#14110f",
    fillText: "#fff6e6",
    line: "rgba(20, 17, 15, 0.18)",
  },
];

const START_BLOCKS: Block[] = [
  { id: 1, kind: "shop", label: "Studio hoodie — new drop" },
  { id: 2, kind: "video", label: "Watch the studio tour" },
  { id: 3, kind: "link", label: "Late Shift playlist" },
];

const MAX_BLOCKS = 6;

export function StackLab() {
  const nextId = useRef(4);
  const inputRefs = useRef(new Map<number, HTMLInputElement>());
  const [blocks, setBlocks] = useState<Block[]>(START_BLOCKS);
  const [themeId, setThemeId] = useState("loud");
  const [handle, setHandle] = useState("donika");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const theme = THEMES.find((item) => item.id === themeId) ?? THEMES[0];
  const cleanHandle = handle.trim().toLowerCase().replace(/^@/, "");
  const handleOk = /^[a-z0-9._-]{3,24}$/.test(cleanHandle);
  const lastGoodHandle = useRef("donika");
  const namedBlocks = blocks.filter((block) => block.label.trim().length > 0);
  const previewHandle = handleOk ? cleanHandle : lastGoodHandle.current;

  useEffect(() => {
    if (handleOk) lastGoodHandle.current = cleanHandle;
  }, [cleanHandle, handleOk]);

  const vars = {
    "--lab-bg": theme.bg,
    "--lab-ink": theme.ink,
    "--lab-fill": theme.fill,
    "--lab-fill-text": theme.fillText,
    "--lab-line": theme.line,
  } as CSSProperties;

  function updateBlock(id: number, label: string) {
    setBlocks((list) =>
      list.map((block) => (block.id === id ? { ...block, label } : block)),
    );
  }

  function cycleKind(id: number) {
    setBlocks((list) =>
      list.map((block) => {
        if (block.id !== id) return block;
        const index = KIND_ORDER.indexOf(block.kind);
        return { ...block, kind: KIND_ORDER[(index + 1) % KIND_ORDER.length] };
      }),
    );
  }

  function moveBlock(index: number, delta: number) {
    setBlocks((list) => {
      const target = index + delta;
      if (target < 0 || target >= list.length) return list;
      const copy = [...list];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  }

  function removeBlock(id: number) {
    setBlocks((list) => list.filter((block) => block.id !== id));
  }

  function addBlock() {
    if (blocks.length >= MAX_BLOCKS) {
      setMessage("Six blocks is the demo cap. The builder has room for thirty.");
      return;
    }
    const id = nextId.current;
    nextId.current += 1;
    setBlocks((list) => [...list, { id, kind: "link", label: "" }]);
    setMessage("New block added. Give it a label.");
    requestAnimationFrame(() => inputRefs.current.get(id)?.focus());
  }

  async function copyLink() {
    const url = `https://liinks.co/${previewHandle}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setMessage(`Copied ${url}`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setMessage(`Your page link is ${url}`);
    }
  }

  return (
    <div className="lab" style={vars}>
      <div className="lab__editor">
        <div className="lab__meta">
          <label className="lab__handle">
            <span className="lab__handlelabel">Your page address</span>
            <span className="lab__handlewrap">
              <span aria-hidden="true">liinks.co/</span>
              <input
                id="lab-handle"
                value={handle}
                onChange={(event) => setHandle(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={!handleOk}
                aria-describedby={handleOk ? undefined : "lab-handle-error"}
              />
            </span>
          </label>

          <fieldset className="lab__themes">
            <legend>Theme</legend>
            <div className="lab__swatches">
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lab__swatch"
                  aria-label={`${item.name} theme`}
                  aria-pressed={item.id === theme.id}
                  onClick={() => {
                    setThemeId(item.id);
                    setMessage(`${item.name} theme applied.`);
                  }}
                >
                  <span
                    className="lab__dot"
                    style={{ background: item.fill, borderColor: item.ink }}
                    aria-hidden="true"
                  />
                  {item.name}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {!handleOk ? (
          <p className="lab__error" id="lab-handle-error">
            Handles take 3–24 lowercase letters, numbers, dots, dashes or
            underscores. Preview keeps your last valid one.
          </p>
        ) : null}

        <div className="lab__listhead">
          <h3>Your blocks</h3>
          <span>
            {blocks.length}/{MAX_BLOCKS}
          </span>
        </div>

        {blocks.length === 0 ? (
          <div className="lab__empty">
            <p>No blocks yet. Add one and watch it land on the page.</p>
            <button type="button" className="lab__add" onClick={addBlock}>
              <span aria-hidden="true">+</span> Add your first block
            </button>
          </div>
        ) : (
          <ul className="lab__blocks">
            {blocks.map((block, index) => {
              const kind = KINDS[block.kind];
              const Icon = kind.Icon;
              return (
                <li className="lab__block" key={block.id}>
                  <button
                    type="button"
                    className="lab__type"
                    onClick={() => cycleKind(block.id)}
                    aria-label={`Block ${index + 1}: ${kind.name}. Change block type`}
                  >
                    <Icon size={15} />
                  </button>
                  <input
                    ref={(node) => {
                      if (node) inputRefs.current.set(block.id, node);
                      else inputRefs.current.delete(block.id);
                    }}
                    className="lab__input"
                    value={block.label}
                    maxLength={40}
                    placeholder="Name this block"
                    aria-label={`Block ${index + 1} label`}
                    aria-invalid={block.label.trim().length === 0}
                    onChange={(event) => updateBlock(block.id, event.target.value)}
                  />
                  <div className="lab__tools">
                    <button
                      type="button"
                      onClick={() => moveBlock(index, -1)}
                      disabled={index === 0}
                      aria-label={`Move block ${index + 1} up`}
                    >
                      <span aria-hidden="true">↑</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(index, 1)}
                      disabled={index === blocks.length - 1}
                      aria-label={`Move block ${index + 1} down`}
                    >
                      <span aria-hidden="true">↓</span>
                    </button>
                    <button
                      type="button"
                      className="lab__remove"
                      onClick={() => removeBlock(block.id)}
                      aria-label={`Remove block ${index + 1}`}
                    >
                      <Close size={14} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {blocks.length > 0 ? (
          <button
            type="button"
            className="lab__add lab__add--inline"
            onClick={addBlock}
            disabled={blocks.length >= MAX_BLOCKS}
          >
            <span aria-hidden="true">+</span> Add a block
          </button>
        ) : null}

        <div className="lab__actions">
          <button type="button" className="lab__copy" onClick={copyLink}>
            {copied ? <Check size={15} /> : <LinkChain size={15} />}
            {copied ? "Link copied" : "Copy page link"}
          </button>
          <Link
            className="lab__start"
            href={`/start?handle=${encodeURIComponent(previewHandle)}&theme=${theme.id}`}
          >
            Keep this stack
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <p className="lab__status" role="status" aria-live="polite">
          {message}
        </p>
      </div>

      <div className="lab__stage" aria-hidden="true">
        <div className="lab__phone">
          <span className="lab__camera" />
          <div className="lab__page">
            <Image
              className="lab__avatar"
              src="/avatars/donika.parker.png"
              alt=""
              width={64}
              height={64}
            />
            <p className="lab__name">Donika Parker</p>
            <p className="lab__at">@{previewHandle}</p>
            {namedBlocks.length === 0 ? (
              <p className="lab__none">Your first block lands here.</p>
            ) : (
              <ul className="lab__pills">
                {namedBlocks.map((block) => {
                  const Icon = KINDS[block.kind].Icon;
                  return (
                    <li key={block.id}>
                      <Icon size={14} />
                      <span>{block.label}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="lab__foot">
              <LinkChain size={13} />
              <span>{iinksLabel(previewHandle)}</span>
            </p>
          </div>
        </div>
        <p className="lab__caption">
          Live preview: {theme.name} theme, {namedBlocks.length}{" "}
          {namedBlocks.length === 1 ? "block" : "blocks"}
        </p>
      </div>
    </div>
  );
}

function iinksLabel(handle: string) {
  return `liinks.co/${handle || "donika"}`;
}
