import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PathView from "../path-view";
import Link from "next/link";
import { careersUsing, getCareer, topics, visibleCareers, visiblePath } from "@/content/learning";
import type { Career } from "@/content/types";


// One route for /learn, /learn/<career> (Entry-level, or Advanced if that is the only published path) and
// /learn/<career>/advanced. A single optional catch-all keeps /learn generated even before any path is published,
// which static export requires of every dynamic route.
export const dynamicParams = false;
export const generateStaticParams = () => [
  { path: [] },
  ...visibleCareers.map((c) => ({ path: [c.slug] })),
  ...visibleCareers.filter((c) => visiblePath(c.entry) && visiblePath(c.advanced)).map((c) => ({ path: [c.slug, "advanced"] })),
];

type Props = { params: Promise<{ path?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [slug, level] = (await params).path ?? [];
  const c = slug ? getCareer(slug) : undefined;
  if (!slug) return { title: "Learning Paths", description: "What to learn for each engineering career, with the best free videos, reading and practice." };
  return c ? { title: `${c.title} ${level ? "advanced " : ""}learning path`, description: c.description } : {};
}

export default async function LearnPage({ params }: Props) {
  const [slug, level, ...rest] = (await params).path ?? [];
  if (!slug) return <Landing />;
  const c = getCareer(slug);
  if (!c || !visibleCareers.includes(c) || rest.length || (level && (level !== "advanced" || !visiblePath(c.entry) || !visiblePath(c.advanced)))) notFound();
  return <PathView career={c} level={level || !visiblePath(c.entry) ? "advanced" : "entry"} />;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const groups: Career["group"][] = ["Software engineering", "Data and AI", "Customer-facing engineering", "Specialized engineering"];

function Landing() {
  return (
    <>
      <div className="phead" style={{ paddingTop: 36 }}>
        <div>
          <h1>Learning Paths</h1>
          <p className="sub">What to learn for each engineering career, with the best free videos, reading and practice. A suggested order, not a course: skip anything you already know.</p>
        </div>
      </div>
      {groups.map((g) => {
        const list = visibleCareers.filter((c) => c.group === g);
        if (list.length === 0) return null;
        return (
          <section key={g}>
            <h2 className="label sechead">{g}</h2>
            <div className="careers">
              {list.map((c) => (
                <Link key={c.slug} className="career" href={`/learn/${c.slug}`}>
                  <span className="n">{c.title}</span>
                  <span className="d">{c.description}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      <section>
        <div className="sechead">
          <h2 className="label">Topics</h2>
          {visibleCareers.length === 0 && <span className="small faint">Career paths are added as their topics are verified.</span>}
        </div>
        <div className="topics">
          {[...topics].sort((a, b) => a.title.localeCompare(b.title)).map((t) => (
            <Link key={t.slug} href={`/learn/topics/${t.slug}`}>
              <span>{t.title}</span>
              <span className="c">{plural(careersUsing(t.slug).length, "path")}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
