import type { LearningResource } from "./types";
import languages from "./library/languages";
import foundations from "./library/foundations";
import databases from "./library/databases";
import backend from "./library/backend";
import frontend from "./library/frontend";
import ai from "./library/ai";
import ml from "./library/ml";
import data from "./library/data";
import customer from "./library/customer";
import systems from "./library/systems";
import production from "./library/production";
import infrastructure from "./library/infrastructure";
import security from "./library/security";
import mobile from "./library/mobile";
import embedded from "./library/embedded";

// Learning resources, each defined once and referenced by id from topics (content/topics/<slug>.ts) and, where the
// same resource also serves interview preparation, from question sets or problem patterns. Records are grouped by
// subject in content/library/<subject>.ts; ids must be unique across all files.
// Every entry was verified by opening it (videos: title, channel, duration and availability on the video page);
// the evidence is in research/learning-paths-2026-11/. Verification is not a human expert review.
// `note` says why the resource is recommended; access lives in `access`, never in the note.
const files = { languages, foundations, databases, backend, production, frontend, ai, ml, data, customer, systems, infrastructure, security, mobile, embedded };

export const library: Record<string, LearningResource> = {};
for (const [file, records] of Object.entries(files)) {
  for (const [id, r] of Object.entries(records)) {
    if (library[id]) throw new Error(`Library id ${id} is defined twice (again in ${file}.ts)`);
    library[id] = r;
  }
}
