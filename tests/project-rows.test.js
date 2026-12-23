const { expect, test } = require("bun:test");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

const script = (name) => readFileSync(resolve(import.meta.dir, "../assets/js", name), "utf8");

/* Runs the real data, model and renderer against a stub page. */
function renderRows(fetch) {
  const list = {
    innerHTML: "",
    getAttribute: () => null,
    setAttribute() {},
  };
  const window = {
    document: {
      readyState: "complete",
      getElementById: (id) => (id === "projects-list" ? list : null),
      querySelector: () => null,
    },
    sessionStorage: { getItem: () => null, setItem() {} },
    fetch,
  };
  ["projects.data.js", "project-model.js", "pages.js"].forEach((name) => {
    new Function("window", script(name))(window);
  });
  return { list, projects: window.PORTFOLIO_PROJECTS };
}

const titleLinks = (html) => [...html.matchAll(/class="row-title" href="([^"]+)"/g)].map((match) => match[1]);

test("report links do not depend on the GitHub API answering", async () => {
  const { list, projects } = renderRows(() => Promise.reject(new Error("HTTP 403")));
  const expected = projects.filter((project) => project.report).map((project) =>
    `https://${(project.owner || "sciencemj").toLowerCase()}.github.io/${project.repo}/${project.report}`);
  expect(expected.length).toBeGreaterThan(1);

  const reports = () => titleLinks(list.innerHTML).filter((href) => href.includes(".github.io/")).sort();
  expect(reports()).toEqual([...expected].sort());
  await new Promise((done) => setTimeout(done, 0));
  expect(reports()).toEqual([...expected].sort());
});
