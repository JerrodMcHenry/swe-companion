import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { careersUsing, getTopic, topics } from "@/content/learning";
import { library } from "@/content/library";
import type { LearningResource } from "@/content/types";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ slug: t.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTopic((await params).slug);
  return t ? { title: t.title, description: t.summary } : {};
}

const accessClass = { Free: "free", "Free with account": "acct", "Partly free": "acct", Paid: "paid" } as const;

function Access({ r }: { r: LearningResource }) {
  return <span className={`tag ${accessClass[r.access]}`}>{r.access}</span>;
}

// One resource list, ordered by usefulness. `start` marks the recommended starting point where the topic names one.
function Resources({ title, ids, note, start }: { title: string; ids: string[]; note?: string; start?: string }) {
  return (
    <section>
      <div className="sechead">
        <h2 className="label">{title}</h2>
        {note && <span className="small faint">{note}</span>}
      </div>
      <div className="list">
        {ids.map((id) => {
          const r = library[id];
          return (
            <a key={id} className="res" href={r.url} target="_blank" rel="noreferrer">
              <div className="grow">
                <div className="t">
                  {r.title} ↗{id === start && <span className="tag start">Start here</span>}
                </div>
                <div className="why">
                  {r.by} · {r.note}
                </div>
              </div>
              <Access r={r} />
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default async function TopicPage({ params }: Props) {
  const t = getTopic((await params).slug);
  if (!t) notFound();
  const used = careersUsing(t.slug);
  return (
    <div className="narrow">
      <div className="crumb">
        <Link href="/learn">Learning Paths</Link> / Topics
      </div>
      <div className="phead">
        <div>
          <h1>{t.title}</h1>
          <p className="sub">{t.why}</p>
        </div>
      </div>
      {used.length > 0 && (
        <div className="used">
          <span>In the paths for</span>
          {used.map((c) => (
            <Link key={c.slug} href={`/learn/${c.slug}`}>
              {c.title}
            </Link>
          ))}
        </div>
      )}

      <section>
        <h2 className="label sechead">What you need to know</h2>
        <ul className="know">
          {t.know.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        {t.howToUse && <p className="small muted" style={{ marginTop: 12 }}>{t.howToUse}</p>}
      </section>

      <section>
        <div className="sechead">
          <h2 className="label">Watch</h2>
          <span className="small faint">Free. You don't need to watch them all.</span>
        </div>
        {t.watch.length === 0 ? (
          <p className="small muted">{t.noVideo}</p>
        ) : (
          <div className="list">
            {t.watch.map((id) => {
              const v = library[id];
              const length = v.kind === "Video" ? v.duration : v.kind === "Playlist" ? `${v.videos} videos` : "Course";
              return (
                <a key={id} className="vid" href={v.url} target="_blank" rel="noreferrer">
                  <span className="play" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    {length}
                  </span>
                  <div className="grow">
                    <div className="t">
                      {v.title} ↗{id === t.start?.watch && <span className="tag start">Start here</span>}
                    </div>
                    <div className="by">
                      {v.by}
                      <span className="sr-only"> · {length}</span>
                    </div>
                    <div className="why">{v.note}</div>
                    <div className="tags">
                      <span className="tag">{v.kind === "Playlist" ? "Playlist" : v.kind === "Course" ? "Video course" : "Video"}</span>
                      {v.level && <span className="tag">{v.level}</span>}
                      <Access r={v} />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </section>

      <Resources title="Read" ids={t.read} note="Pick what suits you." start={t.start?.read} />
      <Resources title="Practice" ids={t.practice} start={t.start?.practice} />
      {t.practiceNote && <p className="small muted" style={{ marginTop: 10 }}>{t.practiceNote}</p>}
      {t.books && t.books.length > 0 && <Resources title="Books and courses" ids={t.books} note="Optional deeper study." />}

      <section>
        <h2 className="label sechead">Interview preparation</h2>
        <div className="list">
          {t.interview.map((l) => (
            <Link key={l.href} className="row" href={l.href}>
              <div className="grow">
                <div className="t">{l.title}</div>
                <div className="why">{l.detail}</div>
              </div>
              <span className="go" aria-hidden="true">›</span>
            </Link>
          ))}
        </div>
        <p className="xs faint" style={{ marginTop: 10 }}>
          Resources checked {new Date(t.checked + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. Recommendations are editorial and have not yet had human expert review.
        </p>
      </section>
    </div>
  );
}
