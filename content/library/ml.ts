import type { LearningResource } from "../types";

// Machine learning engineering: mathematics, ML fundamentals, deep learning, evaluation, features, MLOps, ML system design.
const resources: Record<string, LearningResource> = {
  // ----- Mathematics for ML -----
  "3b1b-essence-linear-algebra": {
    kind: "Playlist", title: "Essence of linear algebra", by: "3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
    videos: 16, level: "Entry", access: "Free",
    note: "Visual intuition for vectors, matrices as transformations, matrix multiplication, dot products and eigenvectors. Chapters 1 to 4 and 9 cover what most ML work uses.",
  },
  "3b1b-essence-calculus": {
    kind: "Playlist", title: "Essence of calculus", by: "3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
    videos: 12, level: "Entry", access: "Free",
    note: "Derivatives and the chain rule (chapter 4) explained visually. Single-variable only; gradients appear in the neural networks series.",
  },
  "statquest-statistics-fundamentals": {
    kind: "Playlist", title: "Statistics Fundamentals", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9",
    videos: 62, level: "Entry", access: "Free",
    note: "Short videos on distributions, mean and variance, expected values, Bayes' theorem, confidence intervals, hypothesis tests and p-values. Pick the topics you need.",
  },
  "mml-book": {
    kind: "Book", title: "Mathematics for Machine Learning", by: "Marc Peter Deisenroth, A. Aldo Faisal and Cheng Soon Ong (Cambridge University Press, 2020)", url: "https://mml-book.github.io/",
    level: "Intermediate", access: "Free",
    note: "The authors keep the PDF free. Read the Linear Algebra, Vector Calculus and Probability and Distributions chapters for gradients and distributions in ML notation.",
  },
  "seeing-theory": {
    kind: "Article", title: "Seeing Theory", by: "Brown University", url: "https://seeing-theory.brown.edu/",
    level: "Entry", access: "Free",
    note: "Interactive visual introduction to probability, distributions, Bayesian inference and frequentist inference.",
  },
  "khan-statistics-probability": {
    kind: "Exercise", title: "Statistics and probability", by: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability",
    level: "Entry", access: "Free",
    note: "Practice problems with worked hints. The Probability, Random variables, Confidence intervals and Significance tests units cover the statistics ML interviews use.",
  },
  "mit-18-06": {
    kind: "Course", title: "MIT 18.06 Linear Algebra (Spring 2010)", by: "Gilbert Strang, MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    level: "Advanced", access: "Free",
    note: "Full university course with video lectures. Optional depth for candidates who want rigorous linear algebra, not required for applied roles.",
  },

  // ----- NumPy and pandas -----
  "galli-pandas-tutorial": {
    kind: "Video", title: "Complete Python Pandas Data Science Tutorial! (2025 Updated Edition)", by: "Keith Galli", url: "https://www.youtube.com/watch?v=2uvysYbKdjM",
    duration: "1:34:11", level: "Entry", access: "Free",
    note: "Current pandas walkthrough with chapters: selecting with loc and iloc, filtering, merges and joins (50:42), missing values (58:33), groupby and pivot tables.",
  },
  "galli-numpy-tutorial": {
    kind: "Video", title: "Complete Python NumPy Tutorial", by: "Keith Galli", url: "https://www.youtube.com/watch?v=GB9ByFAIAH4",
    duration: "58:40", level: "Entry", access: "Free",
    note: "Arrays, indexing, maths, statistics and reshaping, with a comparison to Python lists. Recorded in 2019; the basics shown are unchanged.",
  },
  "numpy-absolute-beginners": {
    kind: "Docs", title: "NumPy: the absolute basics for beginners", by: "NumPy", url: "https://numpy.org/doc/stable/user/absolute_beginners.html",
    access: "Free", note: "Official guide to arrays, shapes, axes, reshaping, aggregation and broadcasting.",
  },
  "pandas-10-minutes": {
    kind: "Docs", title: "10 minutes to pandas", by: "pandas", url: "https://pandas.pydata.org/docs/user_guide/10min.html",
    access: "Free", note: "Official quick tour: selection, missing data, merge and concat, grouping, reshaping and plotting.",
  },
  "matplotlib-quick-start": {
    kind: "Docs", title: "Quick start guide", by: "Matplotlib", url: "https://matplotlib.org/stable/users/explain/quick_start.html",
    access: "Free", note: "Official introduction to figures, axes and the common plot types; enough for exploratory charts.",
  },
  "numpy-100-exercises": {
    kind: "Repo", title: "100 numpy exercises", by: "Nicolas Rougier", url: "https://github.com/rougier/numpy-100",
    level: "Intermediate", access: "Free", note: "Graded NumPy exercises with hints and solutions; good for practising vectorised thinking.",
  },
  "kaggle-learn-pandas": {
    kind: "Exercise", title: "Pandas", by: "Kaggle Learn", url: "https://www.kaggle.com/learn/pandas",
    level: "Entry", access: "Free with account",
    note: "Six short lessons with exercises: indexing, summary functions, grouping and sorting, data types and missing values, renaming and combining.",
  },
  "python-data-science-handbook": {
    kind: "Book", title: "Python Data Science Handbook", by: "Jake VanderPlas", url: "https://jakevdp.github.io/PythonDataScienceHandbook/",
    level: "Intermediate", access: "Free",
    note: "Full text online covering NumPy, pandas, Matplotlib and scikit-learn, with runnable notebooks.",
  },

  // ----- ML fundamentals -----
  "statquest-intro-ml": {
    kind: "Video", title: "A Gentle Introduction to Machine Learning", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI",
    duration: "12:45", level: "Entry", access: "Free",
    note: "Classification, regression and why models are judged on testing data, not training data, in under 13 minutes.",
  },
  "statquest-machine-learning": {
    kind: "Playlist", title: "Machine Learning", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF",
    videos: 106, level: "Entry", access: "Free",
    note: "Clear short videos on each model and idea: bias and variance, regression, regularization, trees, random forests, boosting, k-means and neural networks. Use it as a reference.",
  },
  "statquest-gradient-descent": {
    kind: "Video", title: "Gradient Descent, Step-by-Step", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/watch?v=sDv4f4s2SB8",
    duration: "23:54", level: "Entry", access: "Free",
    note: "Loss functions, gradient descent and stochastic gradient descent worked through with numbers.",
  },
  "google-ml-crash-course": {
    kind: "Course", title: "Machine Learning Crash Course", by: "Google for Developers", url: "https://developers.google.com/machine-learning/crash-course",
    level: "Entry", access: "Free",
    note: "Short modules with interactive exercises: linear and logistic regression, classification, working with data, overfitting and neural networks.",
  },
  "sklearn-getting-started": {
    kind: "Docs", title: "Getting started", by: "scikit-learn", url: "https://scikit-learn.org/stable/getting_started.html",
    access: "Free", note: "The fit and predict workflow, preprocessing pipelines, train/test splits and cross-validation in one official page.",
  },
  "kaggle-intro-ml": {
    kind: "Exercise", title: "Intro to Machine Learning", by: "Kaggle Learn", url: "https://www.kaggle.com/learn/intro-to-machine-learning",
    level: "Entry", access: "Free with account",
    note: "Build a first model in code: data exploration, model validation, underfitting and overfitting, and random forests.",
  },
  "islp": {
    kind: "Book", title: "An Introduction to Statistical Learning, with Applications in Python", by: "James, Witten, Hastie, Tibshirani and Taylor", url: "https://www.statlearning.com/",
    level: "Intermediate", access: "Free",
    note: "The standard readable textbook for classical ML; the authors offer the Python edition as a free download.",
  },

  // ----- Deep learning -----
  "3b1b-neural-networks": {
    kind: "Playlist", title: "Neural networks", by: "3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
    videos: 10, level: "Entry", access: "Free",
    note: "Visual intuition for neurons and layers, gradient descent, backpropagation and the calculus behind it, then transformers and attention.",
  },
  "karpathy-zero-to-hero": {
    kind: "Playlist", title: "Neural Networks: Zero to Hero", by: "Andrej Karpathy", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
    videos: 10, level: "Intermediate", access: "Free",
    note: "Builds backpropagation (micrograd), language models and GPT from scratch in code. Long; the first video alone teaches backprop thoroughly.",
  },
  "pytorch-learn-the-basics": {
    kind: "Docs", title: "Learn the Basics", by: "PyTorch", url: "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
    access: "Free", note: "Official tutorial: tensors, datasets and data loaders, building a network, autograd, the training loop, optimisers, saving models and running on a GPU.",
  },
  "fastai-practical-deep-learning": {
    kind: "Course", title: "Practical Deep Learning for Coders", by: "fast.ai (Jeremy Howard)", url: "https://course.fast.ai/",
    level: "Intermediate", access: "Free",
    note: "Code-first course with videos and notebooks that trains real models early. Best for people who learn by building.",
  },
  "d2l": {
    kind: "Book", title: "Dive into Deep Learning", by: "Zhang, Lipton, Li and Smola", url: "https://d2l.ai/",
    level: "Advanced", access: "Free",
    note: "Free interactive textbook with runnable PyTorch code for every chapter; use it as a reference for optimisers, CNNs, RNNs and attention.",
  },

  // ----- Model evaluation -----
  "statquest-roc-auc": {
    kind: "Video", title: "ROC and AUC, Clearly Explained!", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/watch?v=4jRBRDbJemM",
    duration: "16:17", level: "Entry", access: "Free",
    note: "Builds an ROC curve from confusion matrices at different thresholds, then compares models with AUC and mentions precision for imbalanced data.",
  },
  "statquest-cross-validation": {
    kind: "Video", title: "Machine Learning Fundamentals: Cross Validation", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/watch?v=fSytzGwwBVw",
    duration: "6:04", level: "Entry", access: "Free",
    note: "Why and how k-fold cross-validation is used to compare models, in six minutes.",
  },
  "kohavi-ab-testing-intro": {
    kind: "Video", title: "Quick Introduction To A/B Testing (Lightning Lesson)", by: "Ronny Kohavi", url: "https://www.youtube.com/watch?v=z_52mUxb0_s",
    duration: "47:08", level: "Intermediate", access: "Free",
    note: "A leading experimentation practitioner on when to run A/B tests, statistical power, choosing the metric and common pitfalls. The description promotes his paid courses.",
  },
  "sklearn-model-evaluation": {
    kind: "Docs", title: "Metrics and scoring: quantifying the quality of predictions", by: "scikit-learn", url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    access: "Free", note: "Official reference for classification, regression and ranking metrics, including precision, recall, ROC-AUC, Brier score and NDCG.",
  },
  "madewithml-evaluation": {
    kind: "Article", title: "Evaluating ML models", by: "Made With ML (Goku Mohandas)", url: "https://madewithml.com/courses/mlops/evaluation/",
    access: "Free", note: "Coarse and fine-grained metrics, evaluating data slices, and online evaluation with A/B tests, canary and shadow deployments.",
  },
  "evan-miller-ab-test": {
    kind: "Article", title: "How Not To Run an A/B Test", by: "Evan Miller", url: "https://www.evanmiller.org/how-not-to-run-an-ab-test.html",
    access: "Free", note: "A short classic on why checking results early inflates false positives, and how fixing the sample size avoids it.",
  },
  "kaggle-intermediate-ml": {
    kind: "Exercise", title: "Intermediate Machine Learning", by: "Kaggle Learn", url: "https://www.kaggle.com/learn/intermediate-machine-learning",
    level: "Intermediate", access: "Free with account",
    note: "Hands-on lessons on missing values, categorical variables, pipelines, cross-validation, XGBoost and data leakage.",
  },
  "kohavi-trustworthy-experiments": {
    kind: "Book", title: "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing", by: "Ron Kohavi, Diane Tang and Ya Xu (Cambridge University Press, 2020)", url: "https://experimentguide.com/",
    level: "Advanced", access: "Paid",
    note: "The standard practitioner book on A/B testing at scale, written by experimentation leaders from Microsoft, Google and LinkedIn.",
  },

  // ----- Feature engineering -----
  "statquest-categorical-encoding": {
    kind: "Video", title: "One-Hot, Label, Target and K-Fold Target Encoding, Clearly Explained!!!", by: "StatQuest with Josh Starmer", url: "https://www.youtube.com/watch?v=589nCGeWG1w",
    duration: "15:23", level: "Entry", access: "Free",
    note: "How to turn categories into numbers, and why target encoding can leak the label unless you use k-fold target encoding.",
  },
  "mlcc-numerical-data": {
    kind: "Docs", title: "Working with numerical data", by: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course/numerical-data",
    access: "Free", note: "Module on inspecting data, normalization, binning and outliers, with short exercises.",
  },
  "mlcc-categorical-data": {
    kind: "Docs", title: "Working with categorical data", by: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course/categorical-data",
    access: "Free", note: "Module on vocabularies, one-hot encoding, high-dimensional categories and feature crosses.",
  },
  "hellointerview-feature-engineering": {
    kind: "Article", title: "ML System Design: Feature engineering", by: "Hello Interview", url: "https://www.hellointerview.com/learn/ml-system-design/core-concepts/feature-engineering",
    access: "Free", note: "How engineers discuss features in practice: categorical and numerical features, embeddings as features, leakage and training-serving skew.",
  },
  "kaggle-feature-engineering": {
    kind: "Exercise", title: "Feature Engineering", by: "Kaggle Learn", url: "https://www.kaggle.com/learn/feature-engineering",
    level: "Intermediate", access: "Free with account",
    note: "Lessons with exercises on mutual information, creating features, k-means and PCA features, and target encoding.",
  },
  "huyen-designing-ml-systems": {
    kind: "Book", title: "Designing Machine Learning Systems", by: "Chip Huyen (O'Reilly, 2022)", url: "https://github.com/chiphuyen/dmls-book",
    level: "Intermediate", access: "Paid",
    note: "The production ML book: chapters on feature engineering, deployment, distribution shifts and monitoring, and MLOps infrastructure. The linked repository with chapter summaries is free.",
  },

  // ----- MLOps -----
  "fsdl-2022-deployment": {
    kind: "Video", title: "Lecture 05: Deployment (FSDL 2022)", by: "The Full Stack (Full Stack Deep Learning)", url: "https://www.youtube.com/watch?v=W3hKjXg7fXM",
    duration: "57:28", level: "Intermediate", access: "Free",
    note: "Prototype, model-in-server versus model-as-a-service, REST APIs, Docker, GPU or CPU, batching, caching and edge deployment. Tool examples date from 2022.",
  },
  "fsdl-2022-continual-learning": {
    kind: "Video", title: "Lecture 06: Continual Learning (FSDL 2022)", by: "The Full Stack (Full Stack Deep Learning)", url: "https://www.youtube.com/watch?v=nra0Tt3a-Oc",
    duration: "1:05:17", level: "Intermediate", access: "Free",
    note: "What to monitor in production (12:34), retraining triggers, data curation and offline and online testing of new models.",
  },
  "mlops-zoomcamp-playlist": {
    kind: "Playlist", title: "MLOps Zoomcamp", by: "DataTalksClub", url: "https://www.youtube.com/playlist?list=PL3MmuxUbc_hIUISrluw_A7wDSmfOhErJK",
    videos: 43, level: "Intermediate", access: "Free",
    note: "Hands-on videos: experiment tracking and the model registry with MLflow, batch and web-service deployment (module 4), monitoring with Evidently, testing and CI/CD.",
  },
  "google-mlops-pipelines": {
    kind: "Docs", title: "MLOps: Continuous delivery and automation pipelines in machine learning", by: "Google Cloud Architecture Center", url: "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
    access: "Free", note: "The widely cited MLOps maturity levels: manual process, automated training pipelines, then CI/CD for pipelines, with feature stores, metadata and model registries.",
  },
  "huyen-real-time-ml": {
    kind: "Article", title: "Real-time machine learning: challenges and solutions", by: "Chip Huyen", url: "https://huyenchip.com/2022/01/02/real-time-machine-learning-challenges-and-solutions.html",
    access: "Free", note: "Batch versus online prediction, streaming features, feature stores and continual learning, explained from production experience.",
  },
  "mlops-zoomcamp-repo": {
    kind: "Repo", title: "MLOps Zoomcamp course materials", by: "DataTalksClub", url: "https://github.com/DataTalksClub/mlops-zoomcamp",
    level: "Intermediate", access: "Free",
    note: "Self-paced course materials with homework per module and an end-to-end final project. No live cohort is planned for 2026.",
  },

  // ----- ML system design -----
  "hellointerview-harmful-content-video": {
    kind: "Video", title: "Harmful Content Detection / Content Moderation | ML System Design Problem Breakdown", by: "Hello Interview", url: "https://www.youtube.com/watch?v=9KUC_nHydZg",
    duration: "53:35", level: "Intermediate", access: "Free",
    note: "A full worked design using a delivery framework: problem framing, data and features, modelling, inference and evaluation, then deep dives.",
  },
  "hellointerview-bot-detection-video": {
    kind: "Video", title: "Bot Detection | ML System Design Problem Breakdown", by: "Hello Interview", url: "https://www.youtube.com/watch?v=wI4L11EoW3I",
    duration: "1:01:13", level: "Intermediate", access: "Free",
    note: "A second full worked design, with a deep dive on anomaly detection. Watch it after the first to see the framework applied again.",
  },
  "hellointerview-recsys-basics": {
    kind: "Video", title: "Recommendation System Infra Basics 1", by: "Hello Interview", url: "https://www.youtube.com/watch?v=GncgOIiMII8",
    duration: "9:44", level: "Entry", access: "Free",
    note: "Why naive recommendation fails, candidate generation with similarity search, and multi-stage retrieval and ranking, in under ten minutes.",
  },
  "hellointerview-mlsd-delivery": {
    kind: "Article", title: "ML System Design in a Hurry: Delivery framework", by: "Hello Interview", url: "https://www.hellointerview.com/learn/ml-system-design/in-a-hurry/delivery",
    access: "Free", note: "A step-by-step structure for an ML design discussion, from problem framing and data to modelling, evaluation and deployment.",
  },
  "eugeneyan-system-design-discovery": {
    kind: "Article", title: "System Design for Recommendations and Search", by: "Eugene Yan", url: "https://eugeneyan.com/writing/system-design-for-discovery",
    access: "Free", note: "How real recommendation and search systems split offline and online work, candidate retrieval and ranking, with examples from Alibaba, Facebook, DoorDash and others.",
  },
  "hellointerview-video-recommendations": {
    kind: "Exercise", title: "ML System Design: Video recommendations", by: "Hello Interview", url: "https://www.hellointerview.com/learn/ml-system-design/problem-breakdowns/video-recommendations",
    access: "Free", note: "Written worked design for a recommender: candidate generation, ranking, embeddings, loss functions and cold start. Attempt it yourself before reading.",
  },
  "aimlinterviews-mlsd": {
    kind: "Repo", title: "AIMLInterviews: ML system design", by: "Alireza Dirafzoon", url: "https://github.com/alirezadir/AIMLInterviews/blob/main/src/MLSD/ml-system-design.md",
    access: "Free", note: "A nine-step design template, from problem formulation and offline and online metrics to monitoring, plus sample questions to practise with.",
  },
};

export default resources;
