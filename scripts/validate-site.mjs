import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const pages = ["index.html","projects/index.html","codevault/index.html","novels/index.html","applications/index.html","ai-labs/index.html","creations/index.html","documents/index.html","learning/index.html"];
const errors = [];
const fail = (message) => errors.push(message);
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function resolveLocal(fromPage, target) {
  const parsed = new URL(target, "https://personal-hub.invalid/" + fromPage);
  let pathname = decodeURIComponent(parsed.pathname).replace(/^\/+/, "");
  if (!pathname || pathname.endsWith("/")) pathname += "index.html";
  const resolved = path.posix.normalize(pathname);
  if (resolved.startsWith("../") || resolved === "..") return null;
  return { file: resolved, hash: parsed.hash.slice(1) };
}

for (const page of pages) {
  const absolute = path.join(root, page);
  if (!fs.existsSync(absolute)) { fail(page + ": required page is missing"); continue; }
  const html = read(page);
  if (!/<html\b[^>]*\blang="en"/i.test(html)) fail(page + ": missing document language");
  if (!/<meta\s+name="viewport"/i.test(html)) fail(page + ": missing responsive viewport");
  if (!/<meta\s+http-equiv="Content-Security-Policy"/i.test(html)) fail(page + ": missing Content Security Policy");
  if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(html)) fail(page + ": missing no-index metadata");
  if (!/<meta\s+name="description"/i.test(html)) fail(page + ": missing description metadata");
  if (!/<main\b/i.test(html)) fail(page + ": missing main landmark");
  if (!/<h1\b/i.test(html)) fail(page + ": missing page heading");
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) fail(page + ": inline script is not allowed");
  if (/<style\b/i.test(html)) fail(page + ": inline style block is not allowed");
  if (/\son[a-z]+\s*=/i.test(html)) fail(page + ": inline event handler is not allowed");

  const ids = new Set();
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) {
    if (ids.has(match[1])) fail(page + ": duplicate id " + match[1]);
    ids.add(match[1]);
  }

  for (const match of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    const attribute = match[1];
    const target = match[2].trim();
    if (/^(javascript:|data:text\/html)/i.test(target)) { fail(page + ": unsafe URL " + target); continue; }
    if (/^https?:\/\//i.test(target) || /^(mailto:|tel:|data:)/i.test(target)) continue;
    const local = resolveLocal(page, target);
    if (!local) { fail(page + ": local URL escapes site root: " + target); continue; }
    const targetPath = path.join(root, local.file);
    if (!fs.existsSync(targetPath)) { fail(page + ": broken local " + attribute + ": " + target); continue; }
    if (local.hash && targetPath.endsWith(".html")) {
      const targetHtml = fs.readFileSync(targetPath, "utf8");
      const found = [...targetHtml.matchAll(/\bid="([^"]+)"/g)].some(item => item[1] === local.hash);
      if (!found) fail(page + ": broken anchor: " + target);
    }
  }

  for (const match of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = match[1];
    if (/\btarget="_blank"/i.test(attrs) &&
        !/\brel="[^"]*\bnoopener\b[^"]*\bnoreferrer\b[^"]*"/i.test(attrs)) {
      fail(page + ": new-tab link must include rel=noopener noreferrer");
    }
  }
}

for (const required of ["assets/css/style.css","assets/js/app.js"]) {
  if (!fs.existsSync(path.join(root, required))) fail("missing required asset: " + required);
}
const js = read("assets/js/app.js");
if (/\beval\s*\(|new\s+Function\s*\(/.test(js)) fail("app.js: dynamic code execution is not allowed");
if (/\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/.test(js)) fail("app.js: possible GitHub credential detected");

if (errors.length) {
  console.error("Personal Hub validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log("Personal Hub validation passed: " + pages.length + " pages, links, anchors, metadata and browser-safety checks.");
