import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-modeling",
  title: "Data modeling",
  summary: "Dimensional models for analytics: facts, dimensions, grain, star schemas and slowly changing dimensions.",
  why: "Analytics and data engineering work depends on tables that answer business questions correctly and quickly. Modeling questions appear in most data engineering and analytics engineering interviews.",
  know: [
    "Normalized models for transactional (OLTP) systems versus dimensional models for analytics (OLAP), and why analytics denormalizes",
    "Kimball's four steps: choose the business process, declare the grain, identify the dimensions, identify the facts",
    "Fact tables and measures versus dimension tables and attributes, and keeping one grain per fact table",
    "Star versus snowflake schemas, and surrogate keys versus source (natural) keys",
    "Slowly changing dimensions: type 1 overwrites, type 2 adds a versioned row with validity dates",
    "Layering transformations in analytics engineering: staging, intermediate and mart models",
    "Turning a business question into a schema in an interview: state the grain first, then the tables and keys",
  ],
  watch: ["seattle-dimensional-modeling", "dataexpert-scd-idempotency"],
  read: ["kimball-four-step", "kimball-scd-type-2", "dbt-project-structure"],
  practice: ["dbt-kimball-walkthrough"],
  practiceNote: "Then model one business process you know (orders, rides or sign-ups): write down the grain, sketch the star schema and decide which dimension needs type 2 history.",
  books: ["kimball-dw-toolkit"],
  start: { watch: "seattle-dimensional-modeling", read: "kimball-four-step", practice: "dbt-kimball-walkthrough" },
  howToUse: "The Seattle Data Guy video, the Kimball pages and the dbt walkthrough cover facts, dimensions, grain and star schemas; the walkthrough also starts from an OLTP schema and explains surrogate keys. Slowly changing dimensions are covered by the DataExpert lecture and the Kimball type 2 page; normalization itself is in the Databases and SQL topic.",
  interview: [
    { title: "Data Engineering: Data modeling", href: "/questions/data-engineering?group=Data+modeling", detail: "Facts and dimensions, grain, star schemas and slowly changing dimensions." },
    { title: "SQL & Databases: Database design", href: "/questions/sql-databases?group=Database+design", detail: "Keys, normalization and schema design." },
  ],
  checked: "2026-11-28",
};

export default topic;
