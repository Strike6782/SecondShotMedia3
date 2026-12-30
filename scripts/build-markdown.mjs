// Writes a Markdown version of every page to public/_md/, from the HTML that `next build` made.
// Runs after each build (npm "postbuild"). src/proxy.ts serves these files to AI agents that ask for
// Markdown (Accept: text/markdown); visitors keep getting the normal pages.
import fs from "node:fs";
import path from "node:path";
import TurndownService from "turndown";

const ROOT = process.cwd();
const HTML_DIR = path.join(ROOT, ".next/server/app");
const OUT_DIR = path.join(ROOT, "public/_md");

const text = {
  nl: { language: "Nederlands", more: "Meer", other: "This page in English", overview: "Overzicht van alle pagina's", contact: "Contact" },
  en: { language: "English", more: "More", other: "Deze pagina in het Nederlands", overview: "Overview of all pages", contact: "Contact" },
};

const clean = (value) => value.replace(/\s+/g, " ").trim();

function createConverter(pageUrl) {
  const converter = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced", emDelimiter: "*" });
  // Photos, icons, players and forms say nothing in plain text. Titles of videos are in the captions.
  // Text that is there twice, once for the eye and once for screen readers, is kept once.
  const silent = new Set(["SCRIPT", "STYLE", "SVG", "IMG", "IFRAME", "BUTTON", "FORM", "NOSCRIPT"]);
  converter.addRule("silent", {
    filter: (node) =>
      silent.has(node.nodeName.toUpperCase()) ||
      node.getAttribute("aria-hidden") === "true" ||
      (node.getAttribute("class") ?? "").split(" ").includes("sr-only"),
    replacement: () => "",
  });

  const absolute = (href) => new URL(href, pageUrl).href;

  // Always one line, also for the hero titles that take up two on the page.
  converter.addRule("heading", {
    filter: ["h1", "h2", "h3", "h4"],
    replacement: (_, node) => `\n\n${"#".repeat(Number(node.nodeName[1]))} ${clean(node.textContent)}\n\n`,
  });

  // Cards: the whole card is one link, so link the heading and keep the summary as text.
  converter.addRule("link", {
    filter: (node) => node.nodeName === "A" && Boolean(node.getAttribute("href")),
    replacement: (_, node) => {
      const url = absolute(node.getAttribute("href"));
      const heading = node.querySelector("h2, h3");
      if (heading) {
        const rest = Array.from(node.querySelectorAll("p"), (p) => clean(p.textContent)).filter(Boolean);
        return `\n\n${[`**[${clean(heading.textContent)}](${url})**`, ...rest].join("\n\n")}\n\n`;
      }
      const label = clean(node.textContent);
      return label ? `[${label}](${url})` : "";
    },
  });

  return converter;
}

const attribute = (html, pattern) =>
  (html.match(pattern)?.[1] ?? "").replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&");

function toMarkdown(html, file) {
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
  const url = attribute(html, /<link rel="canonical" href="([^"]+)"/);
  if (!main || !url) throw new Error(`Geen inhoud of canonical gevonden in ${file}`);

  const locale = html.match(/<html[^>]* lang="(nl|en)"/)?.[1] ?? "nl";
  const otherLocale = locale === "nl" ? "en" : "nl";
  const other = attribute(html, new RegExp(`<link rel="alternate" hrefLang="${otherLocale}" href="([^"]+)"`));
  const t = text[locale];

  const header = [
    "---",
    `title: ${JSON.stringify(attribute(html, /<title>([^<]*)<\/title>/))}`,
    `description: ${JSON.stringify(attribute(html, /<meta name="description" content="([^"]*)"/))}`,
    `url: ${url}`,
    `language: ${locale}`,
    "---",
  ].join("\n");

  const body = createConverter(url)
    .turndown(main)
    // Buttons and photo links stand next to each other without a space in the HTML.
    .replace(/\)(?=\[)/g, ") ")
    // Two spaces at the end of a line are a line break; other trailing spaces are noise.
    .replace(/[ \t]+$/gm, (spaces) => (spaces === "  " ? spaces : ""))
    .replace(/\n{3,}/g, "\n\n");

  const footer = [
    `## ${t.more}`,
    "",
    `- [${t.other}](${other})`,
    `- [${t.overview}](${new URL("/llms.txt", url).href})`,
    `- ${t.contact}: ivan@secondshotmedia.nl`,
  ].join("\n");

  return `${header}\n\n${body}\n\n${footer}\n`;
}

const pages = fs
  .readdirSync(HTML_DIR, { recursive: true })
  .map(String)
  // Files that start with "_" are Next.js' own pages, such as the 404.
  .filter((file) => file.endsWith(".html") && !path.basename(file).startsWith("_"));
if (pages.length === 0) throw new Error("Geen pagina's gevonden: draai eerst `next build`");

fs.rmSync(OUT_DIR, { recursive: true, force: true });
for (const file of pages) {
  const target = path.join(OUT_DIR, file.replace(/\.html$/, ".md"));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, toMarkdown(fs.readFileSync(path.join(HTML_DIR, file), "utf-8"), file));
}
console.log(`Markdown: ${pages.length} pagina's in public/_md/`);
