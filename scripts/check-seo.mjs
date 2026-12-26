import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = file => readFileSync("out/" + file, "utf8");
const robots = read("robots.txt");
const origin = new URL(robots.match(/^Sitemap: (.+)$/m)?.[1]).origin;
assert.match(origin, /^https:\/\//);
assert.doesNotMatch(origin, /localhost|127\.0\.0\.1|\[::1\]/);
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
assert.match(robots, /^Allow: \/$/m);

const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, 13, "사이트맵에 서로 다른 13개 URL이 필요합니다.");
assert.equal(urls.length, 13);
const home = read("index.html");
const titles = new Set();
const descriptions = new Set();

function structuredData(html) {
  return JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1]);
}

const graph = structuredData(home)["@graph"];
assert.equal(graph.find(node => node["@type"] === "WebSite").url, origin + "/");
assert.equal(graph.find(node => node["@type"] === "FAQPage").mainEntity.length, 4);
const items = graph.find(node => node["@type"] === "ItemList").itemListElement;
assert.deepEqual(items.map(item => item.url), urls.filter(url => new URL(url).pathname.startsWith("/r/")));
assert.equal(items.length, 8);

for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  assert.ok(pathname.endsWith("/"));
  const html = read(pathname.slice(1) + "index.html");
  const head = html.split("</head>")[0];
  assert.doesNotMatch(head, /noindex|nofollow|localhost/);
  assert.ok(head.includes('rel="canonical" href="' + url + '"'), url);
  assert.ok(head.includes('property="og:url" content="' + url + '"'), url);
  const title = head.match(/<title>(.+?)<\/title>/)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), "제목 누락 또는 중복 " + url);
  assert.ok(description && !descriptions.has(description), "설명 누락 또는 중복 " + url);
  titles.add(title);
  descriptions.add(description);
  const image = new URL(head.match(/property="og:image" content="([^"]+)"/)?.[1]);
  assert.equal(image.origin, origin);
  assert.ok(existsSync("out" + image.pathname));
  assert.ok(head.includes('name="twitter:image" content="' + image.href + '"'));
  if (pathname.startsWith("/r/")) {
    assert.ok(home.includes('<a href="' + pathname + '"'), "홈 링크 누락 " + url);
    const data = structuredData(html);
    assert.equal(data.url, url);
    assert.equal(data.breadcrumb.itemListElement.at(-1).item, url);
  }
}

assert.match(read("404.html"), /name="robots" content="noindex"/);
console.log("SEO 검사 통과", origin, "· 공개 페이지 13개 · 결과 링크 8개 · 404 색인 제외");
