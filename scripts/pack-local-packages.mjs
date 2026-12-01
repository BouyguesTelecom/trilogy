import { execFile } from "node:child_process"
import { mkdtemp, rename, rm } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const tempRoot = await mkdtemp(path.join(os.tmpdir(), "trilogy-local-pack-"))

const packages = [
  {
    name: "@trilogy-ds/react",
    source: path.join(repoRoot, "packages/react/dist"),
    archive: path.join(repoRoot, "trilogy-ds-react-local.tgz"),
  },
  {
    name: "@trilogy-ds/styles",
    source: path.join(repoRoot, "packages/styles"),
    archive: path.join(repoRoot, "trilogy-ds-styles-local.tgz"),
  },
]

try {
  for (const localPackage of packages) {
    const { stdout } = await execFileAsync(
      "npm",
      ["pack", localPackage.source, "--pack-destination", tempRoot, "--json"],
      { cwd: repoRoot }
    )
    const [packed] = JSON.parse(stdout)
    const temporaryArchive = path.join(tempRoot, packed.filename)

    if (packed.name !== localPackage.name) {
      throw new Error(
        `Expected ${localPackage.name}, but npm packed ${packed.name}`
      )
    }

    await rm(localPackage.archive, { force: true })
    await rename(temporaryArchive, localPackage.archive)

    console.log(
      `${localPackage.name}@${packed.version} -> ${path.relative(repoRoot, localPackage.archive)}`
    )
  }
} finally {
  await rm(tempRoot, { recursive: true, force: true })
}
