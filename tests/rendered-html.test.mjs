import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the 原力指南 experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="zh-Hant">/);
  assert.match(html, /<title>原力指南｜原住民族權益生活助手<\/title>/);
  assert.match(html, /您的權益/);
  assert.match(html, /我們陪你一起找到/);
  for (const service of ["土地與禁伐", "升學與獎學金", "工作與創業", "住宅與生活", "長照與福利", "族語與文化"]) {
    assert.match(html, new RegExp(service));
  }
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("includes the requested guidance and accessibility capabilities", async () => {
  const [page, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /speechSynthesis/);
  assert.match(page, /localStorage/);
  assert.match(page, /role="dialog"/);
  assert.match(page, /aria-modal="true"/);
  assert.match(page, /前往禁伐補償資訊系統/);
  assert.match(page, /前往獎助學金申請系統/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.mobile-bar/);
  assert.match(css, /\.large-text/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
