// Checks that the German pages (de/) match the English ones – run by `npm run check`.
//   npm run languages
// For every page of the English navigation:
//   - de/<page>.mdx exists and sits at the same place in the German navigation (the language switcher links there),
//   - every German heading carries the anchor of its English heading ({#…}), in the same order – links and the
//     switcher keep their #anchor,
//   - both pages have the same number of code blocks with the same languages,
//   - the German page shows the German diagrams (images/diagrams/de/).
// The example client page must show the very same code in both languages.
import {readFileSync, existsSync} from "node:fs";

const docs = JSON.parse(readFileSync("docs.json", "utf8"));
const language = (code) => docs.navigation.languages.find((l) => l.language === code);

/** Every page path of a language, in navigation order – generated API pages ("GET /…") excluded. */
const pagesOf = (code) => language(code).tabs.flatMap((tab) => tab.groups.flatMap((group) => group.pages))
    .filter((page) => !page.includes(" "));

/**
 * Mintlify's anchor of a plain heading: lower case, backticks, parentheses and question marks removed, spaces to
 * dashes. A heading with other characters (an apostrophe, a slash, a dot) needs an explicit {#anchor} – Mintlify keeps
 * them in the anchor – so null asks for one.
 */
function slug(text) {
    const anchor = text.toLowerCase().replace(/[`()?]/g, "").trim().replace(/\s+/g, "-");
    return /^[a-z0-9_-]+$/.test(anchor) ? anchor : null;
}

/** Headings (## to ####) outside code blocks, with their explicit or generated anchor. */
function headings(source) {
    const result = [];
    let fence = false;
    for (const line of source.split("\n")) {
        if (/^\s*```/.test(line)) fence = !fence;
        if (fence || !/^#{2,4} /.test(line)) continue;
        const explicit = line.match(/\{#([^}]+)\}\s*$/);
        const text = line.replace(/^#+\s*/, "").replace(/\s*\{#[^}]+\}\s*$/, "");
        result.push({line, explicit: explicit?.[1], anchor: explicit?.[1] ?? slug(text)});
    }
    return result;
}

/** The opening line of every code block (language and title), without indentation. */
const codeBlocks = (source) => [...source.matchAll(/^\s*```(\S*)/gm)].map((m) => m[1]).filter((_, i) => i % 2 === 0);

const problems = [];
const en = pagesOf("en");
const de = pagesOf("de");

en.forEach((page, index) => {
    const german = "de/" + page;
    if (de[index] !== german) problems.push(`navigation: expected ${german} at position ${index + 1}, found ${de[index]}`);
    if (!existsSync(german + ".mdx")) return problems.push(`${german}.mdx is missing`);

    const enSource = readFileSync(page + ".mdx", "utf8");
    const deSource = readFileSync(german + ".mdx", "utf8");

    const enHeadings = headings(enSource);
    enHeadings.filter((heading) => !heading.anchor)
        .forEach((heading) => problems.push(`${page}: give "${heading.line}" an explicit {#anchor}`));
    const deHeadings = headings(deSource);
    if (enHeadings.length !== deHeadings.length) {
        problems.push(`${german}: ${deHeadings.length} headings, the English page has ${enHeadings.length}`);
    } else {
        deHeadings.forEach((heading, i) => {
            if (!heading.explicit) problems.push(`${german}: no {#anchor} on "${heading.line}"`);
            else if (enHeadings[i].anchor && heading.explicit !== enHeadings[i].anchor) {
                problems.push(`${german}: "${heading.line}" should be {#${enHeadings[i].anchor}}`);
            }
        });
    }

    // German pages show the German diagrams.
    for (const m of deSource.matchAll(/src="\/images\/diagrams\/([^"]+)"/g)) {
        if (!m[1].startsWith("de/")) problems.push(`${german}: use /images/diagrams/de/${m[1]}`);
        else if (!existsSync("images/diagrams/" + m[1])) problems.push(`${german}: images/diagrams/${m[1]} is missing`);
    }

    const enCode = codeBlocks(enSource);
    const deCode = codeBlocks(deSource);
    if (enCode.length !== deCode.length || enCode.some((lang, i) => lang !== deCode[i])) {
        problems.push(`${german}: code blocks differ from the English page (${deCode.join(" ")} / ${enCode.join(" ")})`);
    }
});
de.filter((page) => !en.includes(page.replace(/^de\//, ""))).forEach((page) => problems.push(`${page} has no English page`));

// The example client is a copy of the gateway's file – the code must be the same in both languages.
const fences = (file) => [...readFileSync(file, "utf8").matchAll(/^\s*```[\s\S]*?^\s*```\s*$/gm)].map((m) => m[0]);
const example = "eventsub-gateway/guides/example-client.mdx";
const enExample = fences(example);
const deExample = fences("de/" + example);
if (enExample.length !== deExample.length || enExample.some((block, i) => block !== deExample[i])) {
    problems.push(`de/${example}: the code must be the same as on the English page`);
}

if (problems.length) {
    console.error(problems.map((p) => "✗ " + p).join("\n"));
    process.exit(1);
}
console.log(`✓ ${en.length} pages in English and German match`);
