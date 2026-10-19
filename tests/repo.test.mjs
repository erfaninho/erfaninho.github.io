import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (path) => readFileSync(join(root, path), "utf8");
function loadSource(path, transform = (source) => source) {
  const result = ts.transpileModule(transform(read(path)), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", result.outputText)(exports);
  return exports;
}
const { content } = loadSource("src/content.ts");
const { projectSlug } = loadSource("src/lib/projects.ts");

describe("portfolio content and case studies", () => {
  test("features the three projects selected by the owner, in order", () => {
    assert.deepEqual(content.projects.filter((project) => project.featured).map((project) => project.name),
      ["Motion Dynamics", "Teknik", "Rastaar"]);
    assert.equal(content.workExperience.find((job) => job.company === "Motion Dynamics")?.title, "Full-Stack Developer");
    assert.ok(content.workExperience.some((job) => job.company === "Rastaar"));
    assert.ok(content.projects[0].tags.includes("C#"));
    assert.ok(content.projects[0].tags.includes("FastAPI"));
    assert.ok(content.projects[2].tags.includes("Django"));
    assert.ok(content.projects[2].tags.includes("FastAPI"));
  });

  test("keeps earlier work accessible through unique case-study slugs", () => {
    const names = content.projects.map((project) => project.name);
    for (const name of ["E-Commerce Platform", "Reservation System", "Medical Data DApp"]) assert.ok(names.includes(name));
    const slugs = names.map(projectSlug);
    assert.equal(new Set(slugs).size, names.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  test("uses existing image assets and includes substantive project details", () => {
    for (const project of content.projects) {
      assert.ok(existsSync(join(root, "public", project.thumbUrl)), project.thumbUrl + " must exist");
      assert.ok(project.summary.length > 60);
      assert.ok(project.role.length > 0);
      assert.ok(project.outcome.length > 0);
      assert.ok(project.highlights.length >= 3);
      assert.ok(project.imageCaption.length > 0);
    }
  });

  test("credits the tennis analysis integration and the owner's contribution", () => {
    const teknik = content.projects.find((project) => project.name === "Teknik");
    assert.match(teknik.summary, /Rally Form/);
    assert.equal(teknik.role, "Mobile app and backend integration");
    assert.match(teknik.highlights.join(" "), /AIMOCAP analysis service/);
    assert.ok(teknik.tags.includes("LoopBack 4"));
    assert.ok(teknik.tags.includes("React Native"));
  });

  test("uses the live destinations supplied by the owner", () => {
    assert.deepEqual(content.projects.filter((project) => project.featured).map((project) => project.links[0].href), [
      "https://motiondynamics.ai/",
      "https://www.rally-form.com/",
      "https://rastaar.com/en",
    ]);
  });
});

describe("GitHub Pages asset paths", () => {
  for (const base of ["/", "/portfolio/", "./"]) {
    test("resolves relative assets correctly for base " + base, () => {
      const { publicUrl } = loadSource("src/lib/publicUrl.ts",
        (source) => source.replace("import.meta.env.BASE_URL", JSON.stringify(base)));
      assert.equal(publicUrl("resume.pdf"), base + "resume.pdf");
      assert.equal(publicUrl("/project_samples/example.webp"), base + "project_samples/example.webp");
      assert.equal(publicUrl("https://example.com/photo.jpg"), "https://example.com/photo.jpg");
      assert.equal(publicUrl("data:image/png;base64,example"), "data:image/png;base64,example");
    });
  }
});

describe("public route coverage", () => {
  test("retains home, contact, API, case-study, and missing-page routes", () => {
    const app = read("src/App.tsx");
    for (const route of ["/", "/contact", "/api", "/work/:slug", "*"]) {
      assert.ok(app.includes('path="' + route + '"'), "Missing route: " + route);
    }
  });
});
