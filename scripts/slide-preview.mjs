import fs from "node:fs"
import { parseSync } from "@slidev/parser"

// Headmatter keys that apply to the whole deck. A change to one of them is not a
// new slide; the pull request's `deck` artifact still has the full render.
const DECK_KEYS = new Set([
  "aspectRatio",
  "author",
  "canvasWidth",
  "colorSchema",
  "contextMenu",
  "download",
  "drawings",
  "exportFilename",
  "favicon",
  "fonts",
  "highlighter",
  "htmlAttrs",
  "info",
  "keywords",
  "lineNumbers",
  "mdc",
  "monaco",
  "plantUmlServer",
  "presenter",
  "record",
  "remoteAssets",
  "routerMode",
  "selectable",
  "seoMeta",
  "theme",
  "themeConfig",
  "titleTemplate",
  "wakeLock",
])

export function plainTitle(title) {
  return String(title ?? "")
    .replace(/[\u0000-\u001f]+/g, " ")
    .replaceAll("**", "")
    .replaceAll("`", "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160)
}

function stable(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value)
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`
  const keys = Object.keys(value).filter((key) => value[key] !== undefined).sort()
  return `{${keys.map((key) => `${JSON.stringify(key)}:${stable(value[key])}`).join(",")}}`
}

function slideKey(slide) {
  const frontmatter = {}
  for (const [key, value] of Object.entries(slide.frontmatter ?? {})) {
    if (!DECK_KEYS.has(key)) frontmatter[key] = value
  }
  return stable({ frontmatter, content: slide.content ?? "" })
}

// An empty file is not a slide. Slidev's parser reports one blank slide for it,
// which would mark the first real slide as changed when the base has no deck.
function slidesOf(markdown) {
  if (!markdown.trim()) return []
  return parseSync(markdown).slides
}

function longestCommon(baseKeys, headKeys) {
  const rows = baseKeys.length
  const columns = headKeys.length
  const lengths = Array.from({ length: rows + 1 }, () => new Uint16Array(columns + 1))
  for (let row = rows - 1; row >= 0; row--) {
    for (let column = columns - 1; column >= 0; column--) {
      lengths[row][column] = baseKeys[row] === headKeys[column]
        ? lengths[row + 1][column + 1] + 1
        : Math.max(lengths[row + 1][column], lengths[row][column + 1])
    }
  }
  const matches = []
  let row = 0
  let column = 0
  while (row < rows && column < columns) {
    if (baseKeys[row] === headKeys[column]) {
      matches.push([row, column])
      row++
      column++
    } else if (lengths[row + 1][column] >= lengths[row][column + 1]) {
      row++
    } else {
      column++
    }
  }
  return matches
}

// Slides that stayed the same, including ones that only moved because a slide
// was inserted, are left out. An edit sits in the same gap as the slide it
// replaced, so it is "changed"; a slide with no partner on the base is "added".
function classify(baseKeys, headKeys) {
  const matches = longestCommon(baseKeys, headKeys)
  const found = []
  let baseIndex = 0
  let headIndex = 0
  for (const [baseMatch, headMatch] of [...matches, [baseKeys.length, headKeys.length]]) {
    const baseGap = []
    const headGap = []
    while (baseIndex < baseMatch) baseGap.push(baseIndex++)
    while (headIndex < headMatch) headGap.push(headIndex++)
    const paired = Math.min(baseGap.length, headGap.length)
    for (let index = 0; index < paired; index++) found.push({ headIndex: headGap[index], kind: "changed" })
    for (let index = paired; index < headGap.length; index++) found.push({ headIndex: headGap[index], kind: "added" })
    baseIndex = baseMatch + 1
    headIndex = headMatch + 1
  }
  return found
}

export function diffSlides(baseMarkdown, headMarkdown) {
  const baseSlides = slidesOf(baseMarkdown)
  const headSlides = slidesOf(headMarkdown)
  return classify(baseSlides.map(slideKey), headSlides.map(slideKey)).map(({ headIndex, kind }) => {
    const slide = headSlides[headIndex]
    const index = headIndex + 1
    return {
      index,
      kind,
      title: plainTitle(slide.title),
      file: `${index}.png`,
    }
  })
}

function readFlag(name) {
  const index = process.argv.indexOf(name)
  const value = index === -1 ? undefined : process.argv[index + 1]
  if (!value) {
    console.error(`missing ${name}`)
    process.exit(1)
  }
  return value
}

if (process.argv[1] && process.argv.includes("--base")) {
  const base = fs.readFileSync(readFlag("--base"), "utf8")
  const head = fs.readFileSync(readFlag("--head"), "utf8")
  process.stdout.write(`${JSON.stringify({ slides: diffSlides(base, head) })}\n`)
}
