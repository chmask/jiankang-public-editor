import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";

const skills = [
  "orchestrate-public-communication",
  "plan-wechat-content",
  "adapt-writing-for-wechat",
  "package-wechat-publication",
  "review-wechat-performance",
  "plan-linkedin-content",
  "adapt-writing-for-linkedin",
  "package-linkedin-publication",
  "review-linkedin-performance",
  "adapt-social-language",
  "gzh-title-strategist",
];

async function exists(path) {
  await stat(new URL(path, import.meta.url));
}

const manifest = JSON.parse(
  await readFile(new URL("../plugins/jiankang-public-editor/.codex-plugin/plugin.json", import.meta.url), "utf8"),
);
assert.equal(manifest.name, "jiankang-public-editor");
const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
assert.equal(manifest.version, "0.4.2");
assert.equal(manifest.version, pkg.version, "package and plugin versions must match");
assert.equal(manifest.repository, "https://github.com/chmask/jiankang-public-editor");
assert.equal(manifest.homepage, "https://www.ai7habits.com/projects/jiankang-public-editor");

const marketplace = JSON.parse(
  await readFile(new URL("../.agents/plugins/marketplace.json", import.meta.url), "utf8"),
);
assert.equal(marketplace.name, "jiankang-public-editor");
assert.equal(marketplace.plugins[0].name, manifest.name);
assert.equal(marketplace.plugins[0].source.path, "./plugins/jiankang-public-editor");

assert.ok(Array.isArray(manifest.interface.defaultPrompt));
assert.ok(manifest.interface.defaultPrompt.length >= 1 && manifest.interface.defaultPrompt.length <= 3);
const pluginRoot = new URL("../plugins/jiankang-public-editor/", import.meta.url);
for (const skill of skills) {
  const dir = new URL(`skills/${skill}/`, pluginRoot);
  const spec = await readFile(new URL("SKILL.md", dir), "utf8");
  assert.match(spec, /以宿主给出的当前 SKILL\.md 所在目录/);
  for (const [ref] of spec.matchAll(/(?:\.\.\/)*references\/[a-z-]+\.md/g)) {
    const file = new URL(ref, dir);
    assert.ok(file.href.startsWith(pluginRoot.href), ref);
    assert.ok((await readFile(file, "utf8")).trim(), ref);
  }
  const checklist = spec.split("## 执行检查")[1].split("\n\n")[2];
  if (skill.startsWith("review-")) assert.match(checklist, /模拟数据.*Synthetic data.*分母/);
  if (skill === "package-wechat-publication") assert.match(checklist, /publication-package\.md.*title-and-opening\.md.*缺一不可/);
  if (skill === "adapt-writing-for-linkedin") assert.match(checklist, /Diagnosis.*Draft.*Risks/);
  if (skill === "package-linkedin-publication") assert.match(checklist, /Adaptation notes.*Author checks/);
  const config = await readFile(new URL("agents/openai.yaml", dir), "utf8");
  const frontMatter = spec.split(/^---\s*$/m)[1] ?? "";
  assert.equal(frontMatter.match(/^name: (.+)$/m)?.[1], skill, `${skill}: mismatched skill name`);
  assert.match(frontMatter, /^description: \S.+$/m, `${skill}: missing description`);
  // These small manifests use a two-space, top-level policy mapping.
  const lines = config.split(/\r?\n/);
  const policies = lines.filter(line => /^policy\s*:/.test(line));
  assert.equal(policies.length, 1, `${skill}: expected one policy`);
  const index = lines.indexOf(policies[0]);
  const invocation = lines.filter(line => /^\s*allow_implicit_invocation\s*:/.test(line));
  assert.equal(invocation.length, 1, `${skill}: ambiguous invocation policy`);
  assert.match(invocation[0], /^  allow_implicit_invocation: true\s*$/, `${skill}: implicit invocation disabled`);
  assert.equal(lines[index + 1], invocation[0], `${skill}: expected invocation under policy`);
}
for (const name of ["usage-manual.md", "project-archive.md"]) {
  const source = await readFile(new URL(`../docs/${name}`, import.meta.url), "utf8");
  assert.equal(await readFile(new URL(`docs/${name}`, pluginRoot), "utf8"), source,
    `${name}: bundled documentation differs`);
}
await exists("../plugins/jiankang-public-editor/references/linkedin-quality.md");
await exists("../plugins/jiankang-public-editor/references/social-language.md");
const actualSkills = await readdir(new URL("../plugins/jiankang-public-editor/skills", import.meta.url));
assert.deepEqual(actualSkills.sort(), [...skills].sort());
const manual = await readFile(new URL("../docs/usage-manual.md", import.meta.url), "utf8");
assert.ok(manual.includes(`--ref v${manifest.version}`));
assert.ok(manual.includes('$adapt-social-language'));
assert.ok(manual.includes('$gzh-title-strategist'));
const titleRoot = "../plugins/jiankang-public-editor/skills/gzh-title-strategist/";
for (const file of ["UPSTREAM.md", "LICENSE", "references/content-types.md", "references/title-mechanics.md", "references/heat-research.md", "references/empirical-signals.md"]) {
  await exists(titleRoot + file);
}
const license = await readFile(new URL(titleRoot + "LICENSE", import.meta.url));
const licenseBlob = createHash("sha1").update(`blob ${license.length}\0`).update(license).digest("hex");
assert.equal(licenseBlob, "261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64", "preserve the upstream Apache-2.0 license verbatim");

const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
for (const term of [
  "见康公众传播AI主编",
  "$orchestrate-public-communication",
  "作者主权",
  "Apache-2.0",
  "不承诺爆款",
]) {
  assert.match(readme, new RegExp(term.replace("$", "\\$")));
}

console.log(`Validated jiankang-public-editor v${manifest.version}: ${skills.length} Skills`);
