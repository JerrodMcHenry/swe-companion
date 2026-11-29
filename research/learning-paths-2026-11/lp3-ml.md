# LP3 verification: machine learning topics (2026-11-28)

Internal record for the "ml" group. Topics: `math-for-ml`, `numpy-pandas`, `ml-fundamentals`, `deep-learning`, `model-evaluation`, `feature-engineering`, `mlops`, `ml-system-design`. Resources live once in `content/library/ml.ts` (54 records). No human expert review has happened; nothing here is one.

**Levels.** A = metadata re-checked with `ytmeta.py` on 2026-11-28 (title, channel, duration, upload date, playable, captions available). T = topic confirmed from the description chapters or, for playlists, every video title (read from the playlist page). C = the player's own English caption track was captured in a Claude in Chrome tab (muted, captions on, `timedtext` re-read as json3, ad transcripts discarded by checking `v=`); the opening, a passage from the midpoint and topic-term counts were read. **No video was watched in full.** C means the transcript supports the coverage claim, not that the content is technically correct. Playlist sizes for StatQuest and Karpathy were not returned by `ytmeta.py` and were read from the playlist page's own "N videos" text with curl.

**Web pages.** Fetched with curl (browser User-Agent) and text-extracted; the promised material was searched for on the page (Content). Kaggle Learn and Khan Academy are JavaScript-only; their lesson lists were read in the same Chrome tab (Content, browser).

**Shared id.** `google-ml-crash-course` is defined with the course home, `https://developers.google.com/machine-learning/crash-course`, because the classification-metrics page is already in `content/questions.ts`. The home page lists the modules (linear and logistic regression, classification, numerical and categorical data, overfitting, neural networks). `content/questions/ml-fundamentals.ts` uses this URL only as a prefix constant for answer sources, never as a link on its own.

**Duplicate check.** Every URL in `ml.ts` was grepped against `content/questions.ts`, `content/problems.ts`, `content/resources.ts`, `content/questions/*.ts`, `content/companies/*.ts` and every other library file. No duplicates of resource-list links. One partial overlap: the ml-fundamentals question set cites `model_evaluation.html#regression-metrics` as an answer source inside one expanded answer; `sklearn-model-evaluation` links the whole page. Already-linked items deliberately not repeated: MLCC classification page, scikit-learn common pitfalls, Google Rules of ML, Chip Huyen's distribution-shift post, Hello Interview ML SD introduction, ByteByteGo free chapters, AIMLInterviews ML coding, ML Interviews Book.

## 1. math-for-ml

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| Essence of linear algebra (`3b1b-essence-linear-algebra`) **start** | https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab | 16 videos, 3Blue1Brown; all 16 titles read (vectors, matrix multiplication as composition, dot products, eigenvectors). Chapter 1 `fNk_zzaMoSs` 9:51, 2016-08-05: captions (manual, en) opening "The fundamental, root-of-it-all building block for linear algebra is the vector"; midpoint (295 s) on vector addition; counts vector 60, linear algebra 10, scalar 5 | A, T, C (ch. 1) |
| Essence of calculus (`3b1b-essence-calculus`) | https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr | 12 videos; titles read, chapter 4 "Visualizing the chain rule and product rule". No multivariable or gradient chapter | A, T |
| Statistics Fundamentals (`statquest-statistics-fundamentals`) | https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9 | 62 videos; titles include distributions, mean/variance, expected values, conditional probability, Bayes' theorem, CLT, standard error, confidence intervals, hypothesis testing, p-values, power | A (count from page), T |
| Mathematics for Machine Learning (`mml-book`) | https://mml-book.github.io/ | Content: ToC (Linear Algebra, Vector Calculus, Probability and Distribution…), "We will keep PDFs of this book freely available", PDF link `/book/mml-book.pdf`, Cambridge University Press 2020, three authors | Content |
| Seeing Theory (`seeing-theory`) | https://seeing-theory.brown.edu/ | Content: probability, distributions, Bayesian inference sections | Content |
| Khan Academy statistics and probability (`khan-statistics-probability`) **start** | https://www.khanacademy.org/math/statistics-probability | Browser: 16 units incl. Probability (7), Random variables (9), Confidence intervals (11), Significance tests (12) | Content (browser) |
| MIT 18.06 (`mit-18-06`, books) | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | Content: Gilbert Strang, Spring 2010, video lectures | Content |

Start picks: 3Blue1Brown linear algebra is the clear intuition-first entry; Khan Academy is the only practice item. No start read (the MML book is dense; Seeing Theory covers only probability). Gap: no single free video on multivariable gradients for this topic; `howToUse` points to the MML Vector Calculus chapter and the deep-learning topic.

## 2. numpy-pandas

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| Keith Galli pandas tutorial (`galli-pandas-tutorial`) **start** | https://www.youtube.com/watch?v=2uvysYbKdjM | 1:34:11, uploaded 2024-06-29, titled "2025 Updated Edition"; chapters: loc/iloc, filtering, merge/concat (50:42), null values (58:33), groupby, pivot tables | A, T |
| Keith Galli NumPy tutorial (`galli-numpy-tutorial`) | https://www.youtube.com/watch?v=GB9ByFAIAH4 | 58:40, 2019-07-10; chapters: arrays, indexing, maths, statistics, reshaping. Predates NumPy 2.0; the basics shown are unchanged, but not re-run | A, T |
| NumPy absolute basics (`numpy-absolute-beginners`) | https://numpy.org/doc/stable/user/absolute_beginners.html | Content: arrays, axis, reshape, "Broadcasting" section | Content |
| 10 minutes to pandas (`pandas-10-minutes`) | https://pandas.pydata.org/docs/user_guide/10min.html | Content: missing data, merge, concat, groupby, plotting | Content |
| Matplotlib quick start (`matplotlib-quick-start`) | https://matplotlib.org/stable/users/explain/quick_start.html | Content: figures, axes, subplots | Content |
| Kaggle Learn Pandas (`kaggle-learn-pandas`) **start** | https://www.kaggle.com/learn/pandas | Browser: 6 lessons incl. Grouping and Sorting, Data Types and Missing Values, Renaming and Combining; exercises run in Kaggle notebooks (account) | Content (browser) |
| 100 numpy exercises (`numpy-100-exercises`) | https://github.com/rougier/numpy-100 | Content: "100 numpy exercises (with solutions)"; pushed 2026-10-23 | Content |
| Python Data Science Handbook (`python-data-science-handbook`, books) | https://jakevdp.github.io/PythonDataScienceHandbook/ | Content: "full text of the Python Data Science Handbook"; NumPy, pandas, Matplotlib, ML chapters. Edition not stated on the site, so omitted | Content |

Not added: freeCodeCamp NumPy course and NeuralNine "Advanced NumPy" (redundant). Not consequential, so no C check.

## 3. ml-fundamentals

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| A Gentle Introduction to ML (`statquest-intro-ml`) **start** | https://www.youtube.com/watch?v=Gv9_4yMHFhI | 12:45, 2018-11-26. Captions (en) opening "Today, we're going to do a gentle introduction to machine learning"; midpoint (381 s) compares fitting training data with predicting new data; counts test 24, train 13, bias 2, variance 2 | A, T, C |
| Gradient Descent, Step-by-Step (`statquest-gradient-descent`) | https://www.youtube.com/watch?v=sDv4f4s2SB8 | 23:54, 2019-02-05; chapters cover gradient descent and SGD | A, T |
| StatQuest Machine Learning (`statquest-machine-learning`) | https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF | 106 videos; titles read: bias and variance, regression, ridge/lasso, trees, random forests, gradient boost, XGBoost, k-means, neural networks, PyTorch | A (count from page), T |
| Google ML Crash Course (`google-ml-crash-course`, shared) **start** | https://developers.google.com/machine-learning/crash-course | Content: module list (linear regression, logistic regression, classification, data, overfitting, neural networks), interactive exercises | Content |
| scikit-learn Getting started (`sklearn-getting-started`) | https://scikit-learn.org/stable/getting_started.html | Content: fit/predict, Pipeline, train_test_split, cross_val | Content |
| Kaggle Intro to ML (`kaggle-intro-ml`) **start** | https://www.kaggle.com/learn/intro-to-machine-learning | Browser: 7 lessons incl. Model Validation, Underfitting and Overfitting, Random Forests | Content (browser) |
| ISLP (`islp`, books) | https://www.statlearning.com/ | Content: "Download ISL with Python"; authors James, Witten, Hastie, Tibshirani, Taylor named on the page | Content |

Stanford CS229 (`jGwO_UgTS7I`) was not added: a full theory course, optional depth only, and ISLP serves that purpose without a MOOC (CLAUDE.md).

## 4. deep-learning

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| 3Blue1Brown Neural networks (`3b1b-neural-networks`) **start** | https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi | 10 videos; titles: neural network, gradient descent, backpropagation (intuition and calculus), transformers, attention, plus an LLM explainer and a guest video. Chapter 1 `aircAruvnKk` 18:40, 2017-10-05: captions (en) opening "This is a 3. It's sloppily written…"; midpoint (553 s) on weighted sums of activations; counts layer 41, neuron 38, weight 34, activation 17, bias 14, sigmoid 9, relu 4 | A, T, C (ch. 1) |
| Neural Networks: Zero to Hero (`karpathy-zero-to-hero`) | https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ | 10 videos; titles read (micrograd 2:25:52, makemore parts, GPT, tokenizer, GPT-2). Repo says each lecture has exercises in the description | A (count from page), T |
| PyTorch Learn the Basics (`pytorch-learn-the-basics`) **start** | https://docs.pytorch.org/tutorials/beginner/basics/intro.html | Content: tensors, datasets, build the network, autograd, optimization, save/load. Quickstart uses `torch.accelerator` (current API) to move work to CUDA/MPS | Content |
| fast.ai Practical Deep Learning (`fastai-practical-deep-learning`) | https://course.fast.ai/ | Content: "A free course designed for people with some coding experience" | Content |
| Dive into Deep Learning (`d2l`, books) | https://d2l.ai/ | Content: PyTorch code, authors Aston Zhang, Lipton, Mu Li, Smola | Content |

Dropped: Michael Nielsen's chapter 2 URL now redirects to the site home, so it was not linked. The transformers pointer is covered by the 3Blue1Brown playlist (no need to reference `3b1b-transformers` from the ai group).

## 5. model-evaluation

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| ROC and AUC (`statquest-roc-auc`) **start** | https://www.youtube.com/watch?v=4jRBRDbJemM | 16:17, 2019-07-11 revision. Captions (asr, en) opening "Today we're going to talk about ROC and AUC"; midpoint (485 s) defines the false positive rate; counts threshold 40, false positive 24, true positive 18, roc 15, confusion matrix 11, auc 9, precision 5. An ad transcript was discarded | A, T, C |
| Cross Validation (`statquest-cross-validation`) | https://www.youtube.com/watch?v=fSytzGwwBVw | 6:04, 2018-04-24; chapters | A, T |
| Quick Introduction to A/B Testing (`kohavi-ab-testing-intro`) | https://www.youtube.com/watch?v=z_52mUxb0_s | 47:08, 2024-10-17, Ronny Kohavi's own channel; description topics: when to A/B test, power, the OEC, pitfalls; links his paid courses (disclosed in the note) | A, T |
| scikit-learn Metrics and scoring (`sklearn-model-evaluation`) | https://scikit-learn.org/stable/modules/model_evaluation.html | Content: precision, recall, roc_auc, average_precision, mean_squared_error, Brier, NDCG | Content |
| Made With ML Evaluation (`madewithml-evaluation`) | https://madewithml.com/courses/mlops/evaluation/ | Content: confusion matrix, slices, AB tests, canary, shadow, online evaluation | Content |
| How Not To Run an A/B Test (`evan-miller-ab-test`) | https://www.evanmiller.org/how-not-to-run-an-ab-test.html | Content: April 18, 2010; repeated significance testing, fixed sample size | Content (old but stable statistics) |
| Kaggle Intermediate ML (`kaggle-intermediate-ml`) | https://www.kaggle.com/learn/intermediate-machine-learning | Browser: Missing Values, Categorical Variables, Pipelines, Cross-Validation, XGBoost, Data Leakage | Content (browser) |
| Trustworthy Online Controlled Experiments (`kohavi-trustworthy-experiments`, books, Paid) | https://experimentguide.com/ | Content: citation "Kohavi, Ron, Diane Tang, and Ya Xu. 2020… Cambridge University Press" | Content |

Calibration is covered only through the Brier score and calibration references on the scikit-learn metrics page; the dedicated calibration page (verified, Content) was not added to stay within three reads.

## 6. feature-engineering

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| One-Hot, Label, Target and K-Fold Target Encoding (`statquest-categorical-encoding`) **start** | https://www.youtube.com/watch?v=589nCGeWG1w | 15:23, 2023-02-12. Captions (asr, en) opening "today we're going to talk about one hot label and Target encoding"; midpoint (460 s) computes weighted-mean target encodings; counts target encoding 18, discrete 11, leakage 7, one hot 5, k-fold 3. Contains a sponsor segment | A, T, C |
| MLCC Working with numerical data (`mlcc-numerical-data`) | https://developers.google.com/machine-learning/crash-course/numerical-data | Content: normalization, binning, outliers; last updated 2025-08-25 | Content |
| MLCC Working with categorical data (`mlcc-categorical-data`) | https://developers.google.com/machine-learning/crash-course/categorical-data | Content: one-hot, vocabulary, feature crosses, embeddings; last updated 2025-08-25 | Content |
| Hello Interview Feature engineering (`hellointerview-feature-engineering`) | https://www.hellointerview.com/learn/ml-system-design/core-concepts/feature-engineering | Content (31k chars, no lock on the body): embeddings (34 mentions), train/serve skew, feature store (1 mention), leakage | Content |
| Kaggle Intermediate ML (`kaggle-intermediate-ml`) **start** | as above | Missing values and categorical variables lessons | Content (browser) |
| Kaggle Feature Engineering (`kaggle-feature-engineering`) | https://www.kaggle.com/learn/feature-engineering | Browser: mutual information, creating features, k-means, PCA, target encoding; "No cost" | Content (browser) |
| Designing Machine Learning Systems (`huyen-designing-ml-systems`, books, Paid) | https://github.com/chiphuyen/dmls-book | Content: repo with ToC and chapter summaries; summary.md confirms chapters 5 Feature Engineering, 7 Model Deployment and Prediction Service, 8 Data Distribution Shifts and Monitoring, 10 Infrastructure and Tooling for MLOps; huyenchip.com/books confirms "O'Reilly, 2022". O'Reilly's page returned 403 to curl | Content |

Gap: feature stores have no strong free resource inside this topic; `howToUse` points to `huyen-real-time-ml` in the MLOps topic. Only one video: no second credible free video on scaling or feature crosses was stronger than the MLCC modules.

## 7. mlops

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| FSDL 2022 Lecture 05: Deployment (`fsdl-2022-deployment`) **start** | https://www.youtube.com/watch?v=W3hKjXg7fXM | 57:28, 2022-09-05; chapters: prototype, model-in-server, model-as-a-service, REST, Docker, GPU. Captions (asr, en) opening "this week we're going to talk about deploying models into production"; midpoint (1723 s) on quantization and caching; counts deploy 77, docker 63, gpu 33, batch 19, latency 16, model service 11 | A, T, C |
| FSDL 2022 Lecture 06: Continual Learning (`fsdl-2022-continual-learning`) | https://www.youtube.com/watch?v=nra0Tt3a-Oc | 1:05:17, 2022-09-12; chapters: monitoring metrics (12:34), retraining triggers, offline and online testing | A, T |
| MLOps Zoomcamp playlist (`mlops-zoomcamp-playlist`) | https://www.youtube.com/playlist?list=PL3MmuxUbc_hIUISrluw_A7wDSmfOhErJK | 43 videos; all titles read: MLflow tracking and model registry (2.x), pipelines (3.x), three ways of deploying, Flask/Docker, batch scoring (4.x), Evidently monitoring (5.x), testing, Terraform, CI/CD (6.x). Videos date from 2022 | A, T |
| Google MLOps pipelines guide (`google-mlops-pipelines`) | https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning | Content: levels 0–2, continuous training, feature store, metadata, model registry, CI/CD; last updated 2024-08-28. Old cloud.google.com URL redirects here | Content |
| Real-time machine learning (`huyen-real-time-ml`) | https://huyenchip.com/2022/01/02/real-time-machine-learning-challenges-and-solutions.html | Content: batch vs online prediction, feature store, continual learning | Content |
| MLOps Zoomcamp repo (`mlops-zoomcamp-repo`) **start** | https://github.com/DataTalksClub/mlops-zoomcamp | Content: syllabus modules 1–6 with homework and final project; "We don't plan to run a live cohort in 2026. The course is fully available for self-paced study now."; pushed 2026-11-26, 15.6k stars | Content |

Previous research found only vendor overviews for MLOps videos; this search found Full Stack Deep Learning 2022 (official channel "The Full Stack"; course page says all material is "free forever") and DataTalksClub's MLOps Zoomcamp. Currency caveat: tool versions (MLflow, Prefect, Evidently, AWS Lambda) in 2022 recordings may differ from current releases; the concepts still apply. Recheck every six months. Made With ML's serving lesson (verified, Content) was not added: it centres on Ray Serve (Anyscale tooling).

## 8. ml-system-design

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| Harmful Content Detection breakdown (`hellointerview-harmful-content-video`) **start** | https://www.youtube.com/watch?v=9KUC_nHydZg | 53:35, 2025-05-04; chapters: delivery framework, problem framing, data and features, modeling, inference and evaluation, deep dives. Captions (asr, en) opening "excited to be doing our first ML system design video"; midpoint (1607 s) on fusing text and image features in a transformer; counts feature 27, label 16, offline 6, online 6, precision 5. Two ad transcripts discarded (ads skipped) | A, T, C |
| Bot Detection breakdown (`hellointerview-bot-detection-video`) | https://www.youtube.com/watch?v=wI4L11EoW3I | 1:01:13, 2026-01-18; chapters incl. deep dive on anomaly detection | A, T |
| Recommendation System Infra Basics 1 (`hellointerview-recsys-basics`) | https://www.youtube.com/watch?v=GncgOIiMII8 | 9:44, 2025-01-26; chapters: candidate generation, similarity search, multi-stage architecture | A, T |
| Hello Interview delivery framework (`hellointerview-mlsd-delivery`) **start** | https://www.hellointerview.com/learn/ml-system-design/in-a-hurry/delivery | Content (26k chars, free): problem framing, data, features, model, evaluation | Content |
| System Design for Recommendations and Search (`eugeneyan-system-design-discovery`) | https://eugeneyan.com/writing/system-design-for-discovery | Content: candidate retrieval vs ranking, offline vs online, feature store; 2021 with a 2022-04-14 update | Content |
| Hello Interview video recommendations (`hellointerview-video-recommendations`) | https://www.hellointerview.com/learn/ml-system-design/problem-breakdowns/video-recommendations | Content (38k chars, free): candidate generation, ranking, embeddings, loss function, cold start | Content |
| AIMLInterviews ML system design (`aimlinterviews-mlsd`) | https://github.com/alirezadir/AIMLInterviews/blob/main/src/MLSD/ml-system-design.md | Content via raw.githubusercontent.com (github.com page returned 503 twice): 9-step formula and sample questions. Author Alireza Dirafzoon (GitHub profile name); repo pushed 2026-10-08; README advertises coaching | Content |

Representative interviews only: none of these shows any employer's actual format. Mainly relevant to mid-level and senior candidates (Hello Interview introduction, already cited in phase-d-ml.md).

## Summary

- 8 topics, 54 resource records; 20 videos and playlists (13 videos, 7 playlists).
- C: 7 videos (3B1B linear algebra ch. 1, StatQuest intro ML, 3B1B neural networks ch. 1, StatQuest ROC/AUC, StatQuest encoding, FSDL deployment, Hello Interview harmful content). T: 13. All 20 at A.
- No `noVideo` exceptions.
- Book details omitted when unconfirmed: Python Data Science Handbook edition. O'Reilly's DMLS page returned 403; chapter names came from the author's repository instead.
- Not verified: technical accuracy of any video beyond sampled captions; currency of 2022 MLOps tool versions; Kaggle exercises (need an account, not attempted).
