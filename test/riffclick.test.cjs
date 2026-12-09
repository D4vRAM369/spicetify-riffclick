const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../riffclick.js"), "utf8");
const id = "DemoTrack0000000000001";
const track = "spotify:track:" + id;

function harness(language) {
  const view = { opened: [] };
  const ctx = {
    URL, navigator: { language },
    Spicetify: { ContextMenu: { Item: class {
      constructor(label, onClick, shouldAdd) { Object.assign(view, { label, onClick, shouldAdd }); }
      register() { view.registered = true; }
    } } },
    document: {
      body: { append() {} },
      createElement(tag) {
        assert.equal(tag, "a");
        return {
          click() { view.opened.push({ href: this.href, target: this.target, rel: this.rel }); },
          remove() { view.removed = true; }
        };
      }
    }
  };
  vm.runInNewContext(source, ctx);
  return view;
}

for (const [locale, label] of [
  ["es", "Abrir en Spotriff"], ["es-ES", "Abrir en Spotriff"], ["es-419", "Abrir en Spotriff"],
  ["en-US", "Open in Spotriff"], ["de-DE", "Open in Spotriff"], ["ca-ES", "Open in Spotriff"]
]) {
  test("menu label for " + locale, () => {
    const view = harness(locale);
    assert.equal(view.registered, true);
    assert.equal(view.label, label);
  });
}

test("only one valid remote track is accepted", () => {
  const view = harness("en");
  assert.equal(view.shouldAdd([track]), true);
  for (const bad of [[], [track, track], ["spotify:album:" + id], ["spotify:local:abc"],
    ["spotify:episode:" + id], [track + "?x"], [null], undefined]) {
    assert.equal(view.shouldAdd(bad), false);
    view.onClick(bad);
  }
  assert.equal(view.opened.length, 0);
});

test("only the chosen track is passed to Spotriff and the anchor is removed", () => {
  const view = harness("en");
  view.onClick([track]);
  const [{href, target, rel}] = view.opened;
  const url = new URL(href);
  assert.equal(target, "_blank");
  assert.equal(rel, "noopener noreferrer");
  assert.equal(url.origin + url.pathname, "https://www.spotriff.com/en");
  assert.equal(url.searchParams.get("url"), "https://open.spotify.com/track/" + id);
  assert.equal(view.removed, true);
});
