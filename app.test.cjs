const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

function loadApp() {
  const elements = new Map();
  const querySelector = (selector) => {
    if (!elements.has(selector)) elements.set(selector, new EventTarget());
    return elements.get(selector);
  };
  const context = vm.createContext({ document: { querySelector } });
  vm.runInContext(readFileSync(join(__dirname, "src/app.js"), "utf8"), context);
  return { querySelector, profiles: vm.runInContext("profiles", context) };
}

test("ranks by exact distance when the displayed percentages tie", () => {
  const { querySelector, profiles } = loadApp();
  const quiz = querySelector("#quiz");
  Object.assign(quiz, { matches: () => true, name: "housing", value: "60" });
  quiz.dispatchEvent(new Event("input"));

  // Squared distances are 2585 for bee and 2742 for commuter-bird.
  const best = profiles.find((profile) => profile.type === "bee");
  const rows = querySelector("#match-results").innerHTML;
  assert.ok(querySelector("#animal-result").innerHTML.includes(best.name));
  assert.ok(rows.split("</article>")[0].includes(best.name));
  assert.equal(rows.match(/<strong>79%<\/strong>/g).length, 2);
  assert.equal(rows.match(/width: 79%/g).length, 2);
});

test("tapping the background leaves region pins active across renders", () => {
  const { querySelector } = loadApp();
  const map = querySelector("#korea-map");
  const sheet = querySelector("#region-sheet");
  for (const regionId of ["jeju", "honam", "capital"]) {
    const previous = sheet.innerHTML;
    map.closest = () => null;
    map.dispatchEvent(new Event("click"));
    assert.equal(sheet.innerHTML, previous);
    map.closest = () => ({ dataset: { regionId } });
    map.dispatchEvent(new Event("click"));
    assert.notEqual(sheet.innerHTML, previous);
  }
});
