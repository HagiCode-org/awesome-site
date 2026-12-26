import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { THEME_CLASS_SYNC_SCRIPT } from "../src/lib/theme-class-sync.mjs"

const root = fileURLToPath(new URL("../", import.meta.url))
const read = (file) => readFile(new URL(file, `file://${root}`), "utf8")

// The brand pairs of the welcome block (light #476619 / #fff, dark #b8ee75 / #192510). Any other hex colour in
// site.css would be a literal that bypasses the @hagicode/ui tokens.
const BRAND_HEX = new Set(["#476619", "#fff", "#b8ee75", "#192510"])

test("@hagicode/ui is pinned exactly and pnpm stays on 12.16.1", async () => {
  const pkg = JSON.parse(await read("package.json"))
  assert.equal(pkg.dependencies["@hagicode/ui"], "0.19.0")
  assert.equal(pkg.packageManager, "pnpm@12.16.1")
})

test("site.css imports the @hagicode/ui theme tokens before any rule", async () => {
  const css = await read("src/styles/site.css")
  assert.match(css, /^@import "@hagicode\/ui\/theme\.css";/u)
})

test("the brand and link mapping is scoped to the Forest preset in light and dark", async () => {
  const css = await read("src/styles/site.css")
  const light = css.match(/:root\[data-hagilight-theme="forest"\] \{([^}]*)\}/u)
  const dark = css.match(/:root\.dark\[data-hagilight-theme="forest"\] \{([^}]*)\}/u)
  assert.ok(light, "light forest block")
  assert.ok(dark, "dark forest block")
  for (const block of [light[1], dark[1]]) {
    assert.match(block, /--primary-text:/u)
    assert.match(block, /--ring:/u)
    assert.match(block, /--primary-foreground:/u)
  }
  assert.match(light[1], /--sl-color-text-accent: var\(--primary-text\)/u)
  assert.match(light[1], /--sl-radius-md: var\(--radius\)/u)
})

test("the neutrals take their theme.css roles at a specificity above Forest's", async () => {
  const css = await read("src/styles/site.css")
  assert.match(css, /:root:root\[data-hagilight-theme="forest"\]\[data-theme\] \{/u)
  assert.match(css, /--sl-color-bg: var\(--background\);/u)
  assert.match(css, /--sl-color-gray-5: var\(--border\);/u)
})

test("site.css adds no hard-coded hex colour beyond the brand pairs", async () => {
  const css = await read("src/styles/site.css")
  const literals = [...new Set(css.match(/#[0-9a-fA-F]{3,8}\b/gu) ?? [])].map((hex) => hex.toLowerCase())
  const stray = literals.filter((hex) => !BRAND_HEX.has(hex))
  assert.deepEqual(stray, [])
})

test("the astro config sets the dark class from the head script", async () => {
  const config = await read("astro.config.mjs")
  assert.match(config, /import \{ THEME_CLASS_SYNC_SCRIPT \} from "\.\/src\/lib\/theme-class-sync\.mjs"/u)
  assert.match(config, /head: \[\{ tag: "script", content: THEME_CLASS_SYNC_SCRIPT \}\]/u)
})

test("the head script follows Starlight's storage key and data-theme and toggles the dark class", () => {
  assert.match(THEME_CLASS_SYNC_SCRIPT, /localStorage\.getItem\('starlight-theme'\)/u)
  assert.match(THEME_CLASS_SYNC_SCRIPT, /classList\.toggle\('dark', dark\)/u)
  assert.match(THEME_CLASS_SYNC_SCRIPT, /attributeFilter: \['data-theme', 'class'\]/u)
})
