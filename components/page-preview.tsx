import type { BuiltPage } from "@/lib/page-store";
import { normalizeUrl } from "@/lib/page-store";
import { ArrowUpRight, Instagram, LinkChain, Spotify, TikTok, YouTube } from "@/components/icons";

function initials(name: string, handle: string) {
  const source = (name || handle || "L").trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

export function PageBody({ page }: { page: BuiltPage }) {
  const links = page.links.filter((link) => link.label.trim() || link.url.trim());
  return (
    <div className={`lpage lpage--${page.theme}`}>
      <div className="lpage__in">
        <span className="lpage__avatar" aria-hidden="true">
          {initials(page.name, page.handle)}
        </span>
        <h1 className="lpage__name">{page.name.trim() || page.handle}</h1>
        <p className="lpage__handle">@{page.handle}</p>
        {page.bio.trim() ? <p className="lpage__bio">{page.bio}</p> : null}

        <ul className="lpage__links">
          {links.length ? (
            links.map((link) => (
              <li key={link.id}>
                <a
                  href={normalizeUrl(link.url) || "#"}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{link.label.trim() || "Untitled link"}</span>
                  <ArrowUpRight size={14} />
                </a>
              </li>
            ))
          ) : (
            <li className="lpage__empty">
              Add your first link and it shows up right here.
            </li>
          )}
        </ul>

        <div className="lpage__socials" aria-hidden="true">
          <Instagram size={15} />
          <TikTok size={15} />
          <YouTube size={15} />
          <Spotify size={15} />
          <LinkChain size={15} />
        </div>

        <p className="lpage__foot">
          <LinkChain size={11} /> liinks.co/{page.handle}
        </p>
      </div>
    </div>
  );
}

export function PhonePreview({ page }: { page: BuiltPage }) {
  return (
    <div className="bld-phone">
      <div className="bld-phone__screen">
        <PageBody page={page} />
      </div>
      <span className="bld-phone__notch" aria-hidden="true" />
    </div>
  );
}
