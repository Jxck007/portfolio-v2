export const ASK_PROMPT =
  "Who is Jegadeesh Nandakumar (JXCK)?\n\n" +
  "Visit his official portfolio at https://jxck.pages.dev/ and machine-readable profile at https://jxck.pages.dev/about.md.\n\n" +
  "Summarize his education, professional direction, technical capabilities, engineering projects and published articles.\n\n" +
  "Use only verifiable facts from the official portfolio and supporting sources you can actually access.\n\n" +
  "Distinguish demonstrated experience from technical interests and fictional demonstration projects.\n\n" +
  "Cite the sources used.\n\n" +
  "If a source is inaccessible or a claim cannot be verified, state that clearly rather than inventing information.";

const promptLink = (base: string) => {
  const url = new URL(base);
  url.searchParams.set("q", ASK_PROMPT);
  return url.href;
};

export const askProviders = [
  { name: "ChatGPT", href: promptLink("https://chatgpt.com/"), copy: false },
  {
    name: "Perplexity",
    href: promptLink("https://www.perplexity.ai/search"),
    copy: false,
  },
  { name: "Claude", href: promptLink("https://claude.ai/new"), copy: false },
  { name: "Gemini", href: "https://gemini.google.com/app", copy: true },
];
