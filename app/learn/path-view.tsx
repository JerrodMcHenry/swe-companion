import Link from "next/link";
import { getTopic, interviewHref, visiblePath } from "@/content/learning";
import type { Career } from "@/content/types";

// A career's Entry-level or Advanced path: a suggested order of shared topics, each with why it matters for this career.
export default function PathView({ career, level }: { career: Career; level: "entry" | "advanced" }) {
  const path = level === "entry" ? career.entry : career.advanced;
  if (!visiblePath(path)) return null;
  const interview = interviewHref(career);
  const levels = [
    { key: "entry", label: "Entry-level", href: `/learn/${career.slug}`, show: visiblePath(career.entry) },
    { key: "advanced", label: "Advanced", href: `/learn/${career.slug}/advanced`, show: visiblePath(career.advanced) },
  ].filter((l) => l.show);
  return (
    <div className="narrow">
      <div className="crumb">
        <Link href="/learn">Learning Paths</Link> / {career.title}
      </div>
      <div className="phead">
        <div>
          <h1>{career.title}</h1>
          <p className="sub">{career.description}</p>
        </div>
      </div>
      {levels.length > 1 && (
        <nav className="seg" aria-label="Level">
          {levels.map((l) => (
            <Link key={l.key} href={l.href} className={l.key === level ? "on" : undefined} aria-current={l.key === level ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
      <div className="pathnote">
        <span>{level === "advanced" ? "For engineers with production experience. Deeper knowledge complements professional experience; it does not replace it." : "A suggested order, not a requirement. Skip anything you already know."}</span>
        {interview && (
          <Link className="link" href={interview}>
            Interview soon? {career.title} interview prep →
          </Link>
        )}
      </div>
      <ol className="list">
        {path.steps.map((s, i) => {
          // A choice: the user picks one of several alternative topics (for example one backend language).
          if ("choose" in s) {
            return (
              <li key={s.title} className="row">
                <span className="qn">{i + 1}</span>
                <div className="grow">
                  <div className="t">{s.title}</div>
                  <div className="why">{s.why}</div>
                  <div className="used" style={{ marginTop: 8 }}>
                    <span>Choose one:</span>
                    {s.choose.map((slug) => {
                      const t = getTopic(slug);
                      return t ? (
                        <Link key={slug} href={`/learn/topics/${slug}`}>
                          {t.title}
                        </Link>
                      ) : (
                        <span key={slug}>{slug} (not written yet)</span>
                      );
                    })}
                  </div>
                </div>
              </li>
            );
          }
          const topic = getTopic(s.topic);
          const body = (
            <>
              <span className="qn">{i + 1}</span>
              <div className="grow">
                <div className="t">{topic?.title ?? `${s.topic} (not written yet)`}</div>
                <div className="why">{s.why}</div>
              </div>
              {topic && topic.watch.length > 0 && <span className="vc">{topic.watch.length === 1 ? "1 video" : `${topic.watch.length} videos`}</span>}
              {topic && <span className="go" aria-hidden="true">›</span>}
            </>
          );
          return (
            <li key={s.topic}>
              {topic ? (
                <Link className="row" href={`/learn/topics/${topic.slug}`}>
                  {body}
                </Link>
              ) : (
                <div className="row faint">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
