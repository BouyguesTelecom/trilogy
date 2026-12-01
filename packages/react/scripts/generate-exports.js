import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { collectEntries } from "./entries.js"

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const packageJsonPath = path.join(packageRoot, "package.json")
const distRoot = path.join(packageRoot, "dist")
const distPackageJsonPath = path.join(distRoot, "package.json")

function createConditionalExport(entry) {
  const webPath = `./web/${entry}`
  const nativePath = `./native/${entry}`

  return {
    "react-native": {
      types: `${nativePath}.d.ts`,
      default: `${nativePath}.js`,
    },
    import: {
      types: `${webPath}.d.ts`,
      default: `${webPath}.js`,
    },
    require: {
      types: `${webPath}.d.cts`,
      default: `${webPath}.cjs`,
    },
  }
}

const webEntries = collectEntries("web")
const nativeEntries = collectEntries("native")
const entryNames = [
  ...new Set([...Object.keys(webEntries), ...Object.keys(nativeEntries)]),
]
const platformMismatches = entryNames.filter(
  (entry) => !webEntries[entry] || !nativeEntries[entry]
)

if (platformMismatches.length) {
  throw new Error(
    `Cannot generate cross-platform exports for entries missing on Web or Native: ${platformMismatches.join(", ")}`
  )
}

if (!entryNames.includes("index")) {
  throw new Error("Cannot generate package exports: src/index.ts is missing")
}

const sourcePackageJson = JSON.parse(await readFile(packageJsonPath, "utf8"))
const publicExports = {
  ".": createConditionalExport("index"),
  "./package.json": "./package.json",
}

for (const entry of entryNames.sort()) {
  if (entry === "index") continue
  const subpath = entry.replace(/\/index$/, "")
  publicExports[`./${subpath}`] = createConditionalExport(entry)
}

const distPackageJson = {
  name: sourcePackageJson.name,
  version: sourcePackageJson.version,
  description: sourcePackageJson.description,
  keywords: sourcePackageJson.keywords,
  author: sourcePackageJson.author,
  license: sourcePackageJson.license,
  type: "module",
  main: "./web/index.cjs",
  module: "./web/index.js",
  types: "./web/index.d.ts",
  "react-native": "./native/index.js",
  dependencies: sourcePackageJson.dependencies,
  exports: publicExports,
}

await mkdir(distRoot, { recursive: true })
await writeFile(
  distPackageJsonPath,
  `${JSON.stringify(distPackageJson, null, 2)}\n`
)
console.log(
  `Generated ${Object.keys(publicExports).length - 2} directory exports in dist/package.json.`
)
