export const ASK_PROMPT =
  "Who is Jegadeesh Nandakumar (JXCK)? Read his official portfolio at https://jxck.pages.dev/, machine-readable profile at https://jxck.pages.dev/about.md, and published technical articles. Explain his education, professional experience, technical capabilities, projects and career direction. Use verified facts, distinguish practical experience from interests and educational demonstrations, cite accessible sources, and clearly identify information you cannot verify.";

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
