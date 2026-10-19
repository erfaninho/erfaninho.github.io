import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";
import ts from "typescript";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
function load(path, dependencies = {}) {
  const source = readFileSync(join(root, path), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const exports = {};
  new Function("exports", "require", outputText)(exports, (name) => {
    if (!(name in dependencies)) throw new Error("Unexpected test import: " + name);
    return dependencies[name];
  });
  return exports;
}
const content = load("src/content.ts");
const projects = load("src/lib/projects.ts");
const { getGuideContext, contextForViewport, answerPortfolioQuestion } = load("src/lib/portfolioGuide.ts", { "../content": content, "./projects": projects });
const email = "owner@example.test";
const answer = (question, context = "top", lastTopic) => answerPortfolioQuestion(question, context, lastTopic, email);

describe("visible-page context", () => {
  test("follows the visible section rather than a stale route query", () => {
    assert.equal(contextForViewport(900, [{ id: "top", top: -1100, bottom: -100 }, { id: "overview", top: -100, bottom: 950 }], []), "overview");
    assert.equal(contextForViewport(844, [{ id: "experience", top: -600, bottom: -20 }, { id: "studies", top: -20, bottom: 1100 }], []), "studies");
  });
  test("recognizes the project at the reading position and the front card when pinned", () => {
    const regions = [{ id: "projects", top: -500, bottom: 2000 }];
    assert.equal(contextForViewport(900, regions, [{ id: "motion-dynamics", top: -300, bottom: 230 }, { id: "teknik", top: 300, bottom: 1000 }]), "project:teknik");
    assert.equal(contextForViewport(900, regions, [{ id: "motion-dynamics", top: 104, bottom: 700 }, { id: "teknik", top: 104, bottom: 720 }, { id: "rastaar", top: 180, bottom: 800 }]), "project:rastaar");
    assert.equal(contextForViewport(844, regions, [{ id: "rastaar", top: 100, bottom: 1350 }]), "project:rastaar");
  });
  test("keeps the section introduction until a project enters the reading position", () => {
    assert.equal(contextForViewport(900, [{ id: "projects", top: 110, bottom: 2000 }], [{ id: "motion-dynamics", top: 650, bottom: 1300 }]), "projects");
    assert.equal(contextForViewport(900, [{ id: "skills", top: -500, bottom: 80 }, { id: "contact", top: 80, bottom: 1000 }], []), "contact");
  });
  test("provides distinct, usable prompts for every section and featured project", () => {
    const ids = ["top", "overview", "projects", "experience", "studies", "skills", "contact", "project:motion-dynamics", "project:teknik", "project:rastaar"];
    const texts = ids.map((id) => getGuideContext(id).text);
    assert.equal(new Set(texts).size, ids.length);
    for (const id of ids) {
      const context = getGuideContext(id);
      assert.equal(context.suggestions.length, 2);
      for (const suggestion of context.suggestions) assert.doesNotMatch(answer(suggestion.question, id).text, /I don’t have information about that/, id + ": " + suggestion.question);
    }
  });
});

describe("portfolio conversation", () => {
  test("answers individual contributions and technologies with project evidence", () => {
    const rastaar = answer("What technologies did Erfan use in Rastaar?");
    assert.match(rastaar.text, /Django/);
    assert.match(rastaar.text, /FastAPI/);
    assert.match(rastaar.text, /seller dashboards/);
    assert.equal(rastaar.actions[0].to, "/work/rastaar");
    const motion = answer("What did Erfan personally build in Motion Dynamics?");
    assert.match(motion.text, /C#/);
    assert.match(motion.text, /React/);
  });
  test("credits AIMOCAP and does not invent ownership of its model", () => {
    const result = answer("Did he build the AI model in Teknik?");
    assert.match(result.text, /AIMOCAP provides/);
    assert.match(result.text, /did not build the analysis model/);
    assert.match(result.text, /mobile app.*backend integration/);
  });
  test("supports follow-up questions and prioritizes the project currently in view", () => {
    const first = answer("Tell me about Rastaar");
    assert.equal(answer("Tell me more about his contribution", "projects", first.topic).topic, "project:rastaar");
    assert.equal(answer("What did he build here?", "project:teknik", first.topic).topic, "project:teknik");
    assert.match(answer("What backend experience does Erfan have?", "project:teknik", first.topic).text, /Django\/PostgreSQL/);
  });
  test("uses the configured email and real navigation destinations", () => {
    const result = answer("How can I contact Erfan?");
    assert.match(result.text, /owner@example\.test/);
    assert.equal(result.actions[1].href, "mailto:" + email);
    assert.equal(answer("Can I see his CV?").actions[0].file, "resume.pdf");
    assert.equal(answer("Where can I find Erfan’s résumé?").actions[0].file, "resume.pdf");
  });
  test("does not fabricate hiring details or answers outside the portfolio", () => {
    assert.match(answer("What is his salary and availability?").text, /don’t have confirmed/);
    assert.match(answer("What is the weather tomorrow?").text, /don’t have information/);
    assert.match(answer("Are you Erfan?").text, /isn’t a live conversation/);
    assert.match(answer("Is this a real screenshot?", "project:rastaar").text, /labelled as an illustration/);
  });
  test("answers comparisons, education, and ordinary conversation", () => {
    const compare = answer("Compare Motion Dynamics and Teknik");
    assert.equal(compare.actions.length, 2);
    assert.match(compare.text, /Full-stack developer/i);
    assert.match(answer("What did he research?").text, /Unity VR/);
    assert.match(answer("Who is Erfan?").text, /Python developer/);
    assert.match(answer("Thanks!").text, /welcome/);
  });
  test("understands ordinary phrasing without confusing project links with location", () => {
    assert.match(answer("What did he study?").text, /University of Birmingham/);
    assert.match(answer("Which technology does he know?").text, /Python/);
    assert.match(answer("Where can I see his work?").text, /Start with Motion Dynamics/);
    assert.match(answer("Can he work remotely?").text, /don’t have confirmed/);
    assert.match(answer("Are you AI?").text, /information on this site/);
    assert.match(answer("Hi there!").text, /Hi!/);
    const followup = answer("Yes please", "project:teknik");
    assert.equal(followup.topic, "project:teknik");
    assert.match(followup.text, /integrated the AIMOCAP analysis service/);
    assert.match(answer("Tell me more", "overview").text, /Python developer/);
  });
});
