// Checks what AI agents and visitors get from the built site. Run `npm run build` first, then `npm test`.
// To check the live site instead: TEST_URL=https://www.secondshotmedia.nl npm test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { after, before, test } from "node:test";

const PORT = 3457;
const BASE = process.env.TEST_URL ?? `http://localhost:${PORT}`;
const MISSING = "/bestaat-echt-niet-123/";
let server;

const get = (path, accept, init = {}) => fetch(`${BASE}${path}`, { ...init, headers: accept ? { Accept: accept } : {} });
const type = (response) => response.headers.get("content-type") ?? "";
const varies = (response) => (response.headers.get("vary") ?? "").toLowerCase().split(/,\s*/);

before(async () => {
  if (process.env.TEST_URL) return;
  server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("De server startte niet: draai eerst `npm run build`");
});

after(() => server?.kill());

async function sitemapPaths() {
  const xml = await (await get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>https:\/\/www\.secondshotmedia\.nl([^<]*)<\/loc>/g)].map((match) => match[1]);
}

test("the homepage is Markdown for agents that ask for it", async () => {
  const response = await get("/", "text/markdown");
  assert.equal(response.status, 200);
  assert.match(type(response), /^text\/markdown/);
  assert.ok(varies(response).includes("accept"));
  assert.match(await response.text(), /^# Foto en video van uw event\. Nog dezelfde dag opgeleverd\.$/m);
});

test("visitors keep getting HTML", async () => {
  for (const accept of [
    undefined,
    "*/*",
    "text/html",
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "text/html, text/markdown;q=0.5",
    "text/html, text/markdown;q=0",
  ]) {
    const response = await get("/", accept);
    assert.equal(response.status, 200);
    assert.match(type(response), /^text\/html/, `Accept: ${accept}`);
    // From headers() in next.config.ts. `next start` overwrites it on static pages, so only the live site can show it.
    if (process.env.TEST_URL) assert.ok(varies(response).includes("accept"), `Vary bij Accept: ${accept}`);
    assert.match(await response.text(), /<html/);
  }
});

test("Markdown wins a tie and a higher quality value", async () => {
  for (const accept of ["text/markdown, text/html, */*", "text/html;q=0.8, text/markdown", "text/markdown;q=0.9, */*;q=0.1"]) {
    assert.match(type(await get("/", accept)), /^text\/markdown/, `Accept: ${accept}`);
  }
});

test("every page in the sitemap exists as HTML and as Markdown", async () => {
  const paths = await sitemapPaths();
  assert.ok(paths.length >= 66, `${paths.length} pagina's`);
  for (const path of paths) {
    const html = await get(path, "text/html", { redirect: "manual" });
    assert.equal(html.status, 200, path);
    const response = await get(path, "text/markdown", { redirect: "manual" });
    assert.equal(response.status, 200, path);
    assert.match(type(response), /^text\/markdown/, path);
    const body = await response.text();
    assert.ok(body.length > 500, `${path} is te kort`);
    assert.equal(body.match(/^# /gm)?.length, 1, `${path} heeft niet precies één hoofdkop`);
    assert.ok(body.includes(`url: https://www.secondshotmedia.nl${path}\n`), `${path} noemt een ander adres`);
    assert.doesNotMatch(body, /<\/?(div|span|section|a|p)\b/, `${path} bevat HTML`);
  }
});

test("a missing page is a 404, in Markdown for agents and in HTML for visitors", async () => {
  // The last one mixes the Dutch city name with the English address; the others have no page at all.
  for (const path of [MISSING, MISSING.slice(0, -1), "/en/nope/", "/evenementen-fotograaf-videograaf-parijs/", "/en/event-photographer-videographer-den-haag/"]) {
    const markdown = await get(path, "text/markdown");
    assert.equal(markdown.status, 404, path);
    assert.match(type(markdown), /^text\/markdown/, path);
    assert.ok(varies(markdown).includes("accept"));
    assert.match(await markdown.text(), /https:\/\/www\.secondshotmedia\.nl\/llms\.txt/);

    const html = await get(path, "text/html");
    assert.equal(html.status, 404, path);
    assert.match(type(html), /^text\/html/, path);
  }
});

test("old addresses still redirect when an agent asks for Markdown", async () => {
  const response = await get("/contact/", "text/markdown");
  assert.equal(response.status, 200);
  assert.ok(response.url.endsWith("/over-en-contact/"));
  assert.match(type(response), /^text\/markdown/);
});

test("files are left alone", async () => {
  assert.match(type(await get("/robots.txt", "text/markdown")), /^text\/plain/);
  assert.match(type(await get("/sitemap.xml", "text/markdown")), /xml/);
});

test("llms.txt says when to use us and only links to pages that exist", async () => {
  const body = await (await get("/llms.txt")).text();
  assert.match(body, /^# Second Shot Media\n\n> /);
  assert.match(body, /^## When to use Second Shot Media$/m);
  assert.match(body, /^## Wanneer inschakelen$/m);
  for (const [, path] of body.matchAll(/\]\(https:\/\/www\.secondshotmedia\.nl([^)#]*)/g)) {
    assert.equal((await get(path, undefined, { redirect: "manual" })).status, 200, path);
  }
});

test("the privacy page is there in both languages and linked from every page", async () => {
  for (const [path, home] of [["/privacy/", "/"], ["/en/privacy/", "/en/"]]) {
    const body = await (await get(path, "text/markdown")).text();
    assert.ok(body.length > 2000, path);
    assert.ok((await (await get(home)).text()).includes(`href="${path}"`), `${home} linkt niet naar ${path}`);
  }
});

test("Utrecht has one page for photography and one for video, and Amsterdam is in the footer", async () => {
  const photo = await (await get("/evenementen-fotograaf-videograaf-utrecht/")).text();
  assert.match(photo, /<title>Eventfotograaf Utrecht[^<]*<\/title>/);
  const video = await (await get("/videograaf-utrecht/")).text();
  assert.doesNotMatch(video, /videograaf en fotograaf in Utrecht/);
  for (const page of [photo, video]) assert.ok(page.includes('href="/evenementen-fotograaf-videograaf-amsterdam/"'));
});
