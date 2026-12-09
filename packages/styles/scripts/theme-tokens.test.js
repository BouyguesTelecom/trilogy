import { strict as assert } from "node:assert"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

import { buildTheme, renderTheme } from "./theme-tokens.js"

const source = (name) =>
  new URL(`../../figma/src/variables/${name}.tokens.json`, import.meta.url)
const load = async (name) => JSON.parse(await readFile(source(name), "utf8"))

test("generates every semantic theme group and preserves alpha and public names", async () => {
  const [light, dark, dimensions, fonts] = await Promise.all(
    ["Light", "Dark", "Dimensions", "Fonts"].map(load)
  )
  const theme = buildTheme({ light, dark, dimensions, fonts })
  assert.equal(theme.colors.light.backgroundOverlay, "rgba(0, 0, 0, 0.5)")
  assert.equal(theme.colors.dark.backgroundOverlay, "rgba(0, 0, 0, 0.5)")
  assert.equal(
    theme.colors.light.backgroundHover,
    light.Background["background-hover"].$value.hex.toLowerCase()
  )
  assert.equal(theme.colors.light.backgroundTransparent, "transparent")
  assert.equal(theme.fonts.fontSizeXxl, fonts.Size.xxl.$value)
  assert.equal(theme.spacings.spacingMd, dimensions.Spacing.md.$value)
  assert.equal(
    theme.borderWidths.borderWidthMd,
    dimensions.Border["width-md"].$value
  )
  assert.equal(theme.iconSizes.iconSizeMd, dimensions.Icon["size-md"].$value)
  assert.equal(theme.sizes.sizeMd, dimensions.size.md.$value)
  assert.equal(
    await readFile(
      new URL("../../react/src/constants/theme/theme.ts", import.meta.url),
      "utf8"
    ),
    renderTheme(theme)
  )
  assert.equal(
    await readFile(
      new URL("../../react/src/constants/theme/theme.web.ts", import.meta.url),
      "utf8"
    ),
    renderTheme(theme, { icons: false })
  )
})

test("detects mismatched modes and preserves arbitrary fractional alpha", async () => {
  const [light, dark, dimensions, fonts] = await Promise.all(
    ["Light", "Dark", "Dimensions", "Fonts"].map(load)
  )
  light.Background.overlay.$value = {
    hex: "#804020",
    components: [128 / 255, 64 / 255, 32 / 255],
    alpha: 0.25,
  }
  assert.equal(
    buildTheme({ light, dark, dimensions, fonts }).colors.light
      .backgroundOverlay,
    "rgba(128, 64, 32, 0.25)"
  )
  delete dark.Background.overlay
  assert.throws(
    () => buildTheme({ light, dark, dimensions, fonts }),
    /Light and dark color token names differ/
  )
})
