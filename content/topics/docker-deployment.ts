import type { Topic } from "../types";

const topic: Topic = {
  slug: "docker-deployment",
  title: "Docker and deployment",
  summary: "Containers, Dockerfiles, Compose, environment configuration and a basic CI pipeline.",
  why: "Most teams build, test and ship services as container images through a CI pipeline. Being able to containerize and deploy your own service is expected even at entry level.",
  know: [
    "Images versus containers, registries and tags",
    "Writing a Dockerfile: base images, layers and the build cache, and multi-stage builds",
    "Ports, volumes and environment variables when running a container",
    "Docker Compose for running a service with its database locally",
    "Configuration in the environment, not in code (twelve-factor)",
    "A CI pipeline that runs tests and builds an image on every push (GitHub Actions)",
    "Deploying a container to a managed platform and checking that it is healthy",
  ],
  watch: ["nana-docker-crash-course", "github-actions-beginners"],
  read: ["docker-build-images-path", "twelve-factor-config", "github-actions-understand"],
  practice: ["docker-get-started-path", "github-actions-quickstart"],
  practiceNote: "Containerize one of your projects, add a CI workflow that runs its tests, and deploy the image to a managed container platform's free tier if one is available to you.",
  start: { watch: "nana-docker-crash-course", read: "docker-build-images-path", practice: "docker-get-started-path" },
  howToUse: "Nana's video and Docker's image path cover images and Dockerfiles; Compose and volumes are in Docker's hands-on path. Deployment platforms differ, so follow your chosen platform's own guide; Kubernetes is an infrastructure topic and is not needed here.",
  interview: [
    { title: "Backend Engineering: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "CI, delivery versus deployment, verifying and rolling back deployments, containers." },
    { title: "Backend Engineering: Logging & configuration", href: "/questions/backend-engineering?group=Logging+%26+configuration", detail: "Configuration and secrets across environments." },
  ],
  checked: "2026-11-28",
};

export default topic;
