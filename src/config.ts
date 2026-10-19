import { publicUrl } from "./lib/publicUrl";

function splitCsv(value: string) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export const config = {
  title: import.meta.env.VITE_SITE_TITLE ?? "Erfan Echresh",
  profileImageUrl: publicUrl(import.meta.env.VITE_PROFILE_IMAGE_URL ?? "erfan-pixel-portrait.png"),
  githubRepoUrl: import.meta.env.VITE_GITHUB_REPO_URL ?? "https://github.com/erfaninho/erfaninho.github.io",
  githubProfileUrl: import.meta.env.VITE_GITHUB_PROFILE_URL ?? "https://github.com/erfaninho",
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL ?? "https://www.linkedin.com/in/mohammad-erfan-echresh-4b51a2263/",
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? "erfan_bcln@yahoo.com",
  apiCaller: {
    models: splitCsv(import.meta.env.VITE_API_MODELS ?? "gemini-2.5-flash-lite"),
    endpointTemplate:
      import.meta.env.VITE_API_ENDPOINT_TEMPLATE ??
      "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
  },
};
