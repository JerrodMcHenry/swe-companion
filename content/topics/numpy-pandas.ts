import type { Topic } from "../types";

const topic: Topic = {
  slug: "numpy-pandas",
  title: "NumPy and pandas",
  summary: "Numerical Python for data, ML and quant work: arrays, vectorisation, DataFrames and plotting.",
  why: "NumPy and pandas are how Python engineers load, clean and transform data before any model or analysis, and practical ML and data screens often ask you to use them live.",
  know: [
    "NumPy arrays, dtypes, shapes and axes, and reshaping",
    "Vectorised operations instead of Python loops, and broadcasting rules",
    "Boolean masks and fancy indexing to filter and select data",
    "pandas Series and DataFrames, and selecting with loc and iloc",
    "Grouping and aggregating with groupby, and pivot tables",
    "Joining tables with merge and concat, and the join types",
    "Finding and handling missing values (isna, dropna, fillna)",
    "Quick exploratory plots with Matplotlib or the pandas plot method",
  ],
  watch: ["galli-pandas-tutorial", "galli-numpy-tutorial"],
  read: ["numpy-absolute-beginners", "pandas-10-minutes", "matplotlib-quick-start"],
  practice: ["kaggle-learn-pandas", "numpy-100-exercises"],
  practiceNote: "Then take a public CSV dataset, clean it, join it to a second table and answer three questions with groupby and one chart.",
  books: ["python-data-science-handbook"],
  start: { watch: "galli-pandas-tutorial", practice: "kaggle-learn-pandas" },
  howToUse: "The two Keith Galli videos and the official guides cover the same ground; use whichever suits you and keep the official pages as reference. Broadcasting is covered in the NumPy beginners guide, and plotting only in the Matplotlib guide and the pandas tour.",
  interview: [
    { title: "Python questions", href: "/questions/python", detail: "Core Python asked alongside data work." },
    { title: "ML Fundamentals: Practical exercises", href: "/questions/ml-fundamentals?group=Practical+exercises", detail: "Hands-on ML exercises that use these libraries." },
    { title: "Data Engineering: Practical exercises", href: "/questions/data-engineering?group=Practical+exercises", detail: "Representative data transformation exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
