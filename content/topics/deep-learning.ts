import type { Topic } from "../types";

const topic: Topic = {
  slug: "deep-learning",
  title: "Deep learning",
  summary: "Neural networks, backpropagation, training loops and PyTorch basics.",
  why: "Most modern ML systems, from ranking to language models, are neural networks. ML engineers are expected to explain how they train and to write a working PyTorch training loop.",
  know: [
    "Neurons, layers, weights, biases and activation functions such as ReLU",
    "Backpropagation as the chain rule applied through a network",
    "The training loop: forward pass, loss, backward pass and optimiser step",
    "Optimisers (SGD with momentum, Adam), learning rates, batch size and epochs",
    "Overfitting in deep networks, and dropout, weight decay and early stopping",
    "What CNNs and RNNs are for, and that transformers now dominate sequence tasks",
    "PyTorch tensors, autograd, Dataset and DataLoader, and moving work to a GPU",
  ],
  watch: ["3b1b-neural-networks", "karpathy-zero-to-hero"],
  read: ["pytorch-learn-the-basics"],
  practice: ["fastai-practical-deep-learning"],
  practiceNote: "Then follow Karpathy's first video to rebuild micrograd yourself, and train a small network on MNIST in PyTorch.",
  books: ["d2l"],
  start: { watch: "3b1b-neural-networks", read: "pytorch-learn-the-basics" },
  howToUse: "3Blue1Brown gives the intuition, including transformers in later chapters; Karpathy's first video and the PyTorch tutorial turn it into code. Optimisers, regularization, CNNs and RNNs are covered in Dive into Deep Learning and fast.ai rather than the videos.",
  interview: [
    { title: "ML Fundamentals: Neural networks", href: "/questions/ml-fundamentals?group=Neural+networks", detail: "Neural network questions with answers." },
    { title: "AI Engineering: LLM fundamentals", href: "/questions/ai-engineering?group=LLM+fundamentals", detail: "Transformers, tokens and embeddings." },
    { title: "ML Fundamentals: Practical exercises", href: "/questions/ml-fundamentals?group=Practical+exercises", detail: "ML coding exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
