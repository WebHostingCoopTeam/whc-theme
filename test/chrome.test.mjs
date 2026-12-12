import assert from "node:assert/strict";
import { test } from "node:test";

import { createElement as h } from "react";
import { renderToString } from "react-dom/server";

import { Footer, Header, TopBar } from "../chrome.js";
import { ThemeChooser, ThemeProvider } from "../react.js";

function renderChrome(site, headerProps = {}) {
  return renderToString(
    h(
      "div",
      null,
      h(TopBar, { site }),
      h(Header, { site, ...headerProps }),
      h(Footer, { site }),
    ),
  );
}

test("chrome: cross-site links are relative on main, absolute elsewhere", () => {
  const main = renderChrome("main");
  for (const path of ["/hosting", "/membership", "/about", "/contact", "/about-coop"]) {
    assert.ok(main.includes(`href="${path}"`), `main missing ${path}`);
  }
  for (const site of ["townhall", "blog", "example"]) {
    const html = renderChrome(site);
    assert.ok(html.includes('href="https://webhosting.coop/hosting"'), site);
    assert.ok(!html.includes('href="/hosting"'), `${site} must not link relatively`);
  }
  for (const site of ["main", "townhall", "blog", "example"]) {
    const html = renderChrome(site);
    assert.ok(html.includes('href="https://townhall.webhosting.coop"'), site);
    assert.ok(html.includes('href="https://blog.webhosting.coop"'), site);
    assert.ok(
      html.includes('href="https://dashboard.webhosting.coop/index.php/login"'),
      site,
    );
    assert.ok(html.includes('href="tel:+18555122667"'), site);
  }
});

test("chrome: aria-current marks the current site, never a false current page", () => {
  for (const site of ["main", "townhall", "blog", "dev", "example"]) {
    const html = renderChrome(site);
    assert.ok(
      !html.includes('aria-current="page"'),
      `${site}: logo/cross-site links are not the current page`,
    );
  }
  const townhall = renderChrome("townhall");
  assert.equal(townhall.match(/aria-current="true"/g).length, 2);
  const blog = renderChrome("blog");
  assert.equal(blog.match(/aria-current="true"/g).length, 2);
  const dev = renderChrome("dev");
  assert.equal(dev.match(/aria-current="true"/g).length, 2);
  assert.ok(!renderChrome("main").includes("aria-current"));
});

test("chrome: disclosure buttons wire aria-controls to their panels", () => {
  const html = renderChrome("main", {
    companyNav: h("a", { href: "/team" }, "Team"),
  });
  const controls = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((m) => m[1]);
  // Menu button and COMPANY button (the chooser panel is unmounted
  // while closed, so its trigger carries no aria-controls yet).
  assert.equal(controls.length, 2);
  for (const id of controls) {
    assert.ok(html.includes(`id="${id}"`), `aria-controls ${id} has no target`);
  }
  assert.ok(!html.includes("aria-haspopup=\"true\""), "disclosure, not a menu");
  // COMPANY grouping: About/Contact live in the panel, not top level
  // (they appear once in the header panel and once in the footer).
  assert.equal(html.match(/href="\/about"/g).length, 2);
});

test("chooser: SSR trigger advertises the dialog and its panel id", () => {
  const html = renderToString(h(ThemeProvider, null, h(ThemeChooser)));
  assert.match(html, /aria-haspopup="dialog"/);
  assert.match(html, /aria-expanded="false"/);
  assert.ok(!html.includes("aria-controls"), "closed panel is unmounted");
  assert.match(html, /aria-label="Theme: WHC Light\. Change theme"/);
});

test("chrome: logo img carries intrinsic dimensions (no layout shift)", () => {
  const html = renderToString(
    h("div", null, h(Header, { site: "main", logoSrc: "/logo.svg" }),
      h(Footer, { site: "main", logoSrc: "/footer.svg" })),
  );
  const imgs = html.match(/<img[^>]*>/g);
  assert.equal(imgs.length, 2);
  for (const img of imgs) {
    assert.match(img, /width="235"/);
    assert.match(img, /height="59"/);
  }
});
