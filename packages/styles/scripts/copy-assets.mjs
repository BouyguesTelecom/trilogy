import { cp, mkdir, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const packageDir = path.resolve(scriptDir, "..")
const sourceDir = path.join(packageDir, "assets")
const destinationDir = path.join(packageDir, "dist/assets")

await rm(destinationDir, { recursive: true, force: true })
await mkdir(destinationDir, { recursive: true })
await cp(sourceDir, destinationDir, { recursive: true })

console.log(`Copied assets from ${sourceDir} to ${destinationDir}`)
