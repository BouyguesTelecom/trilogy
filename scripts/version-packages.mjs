#!/usr/bin/env node

import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const directory = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(directory, '..')
const changelogPath = path.join(root, 'CHANGELOG.md')
const planPath = path.join(os.tmpdir(), `trilogy-changeset-plan-${process.pid}.json`)
const temporaryChangelogPath = path.join(root, `CHANGELOG.md.${process.pid}.tmp`)
const changesetsBin = path.join(root, 'node_modules', '@changesets', 'cli', 'bin.js')
const corePackages = new Set(['@trilogy-ds/react', '@trilogy-ds/assets', '@trilogy-ds/styles', '@trilogy-ds/vanilla'])

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) {
    throw new Error(`${path.basename(command)} exited with code ${result.status ?? 'unknown'}`)
  }
}

function getNextRootVersion(changelog, releases) {
  const latestVersion = changelog.match(/^## \[(\d+)\.(\d+)\.(\d+)\] - /m)
  if (!latestVersion) {
    throw new Error('Could not find a stable version heading in the root CHANGELOG.md')
  }

  const bumpTypes = { patch: 0, minor: 1, major: 2 }
  const highestBump = releases.reduce((highest, release) => {
    const bump = bumpTypes[release.type]
    return bump === undefined ? highest : Math.max(highest, bump)
  }, -1)
  if (highestBump === -1) throw new Error('Core package release has no SemVer bump type')

  let [major, minor, patch] = latestVersion.slice(1).map(Number)
  if (highestBump === bumpTypes.major) {
    major += 1
    minor = 0
    patch = 0
  } else if (highestBump === bumpTypes.minor) {
    minor += 1
    patch = 0
  } else {
    patch += 1
  }
  return `${major}.${minor}.${patch}`
}

function createRootChangelogEntry(changelog, plan) {
  const coreReleases = plan.releases.filter((release) => corePackages.has(release.name))
  if (coreReleases.length === 0) return null

  const versions = new Set(coreReleases.map((release) => release.newVersion))
  if (versions.size !== 1) {
    throw new Error(`Core packages have mismatched release versions: ${[...versions].join(', ')}`)
  }

  const version = getNextRootVersion(changelog, coreReleases)
  const escapedVersion = version.replaceAll('.', '\\.')
  if (new RegExp(`^## \\[${escapedVersion}\\] - `, 'm').test(changelog)) {
    throw new Error(`CHANGELOG.md already contains a section for ${version}`)
  }

  const summaries = [
    ...new Set(plan.changesets.map(({ summary }) => summary.trim().replace(/\s+/g, ' ')).filter(Boolean)),
  ]
  if (summaries.length === 0) summaries.push('Internal package dependencies updated.')

  const date = new Date().toISOString().slice(0, 10)
  const section = `## [${version}] - ${date}\n${summaries.map((summary) => `- ${summary}`).join('\n')}\n\n`
  const insertionPoint = changelog.search(/^## \[/m)
  if (insertionPoint === -1) {
    throw new Error('Could not find a version heading in the root CHANGELOG.md')
  }

  return {
    version,
    content: `${changelog.slice(0, insertionPoint)}${section}${changelog.slice(insertionPoint)}`,
    section: section.trimEnd(),
  }
}

async function synchronizeCorePackageVersions(version) {
  const packageDirectories = ['react', 'assets', 'styles', 'vanilla']
  await Promise.all(
    packageDirectories.map(async (directory) => {
      const packageJsonPath = path.join(root, 'packages', directory, 'package.json')
      const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf8'))
      packageJson.version = version
      await fs.writeFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`)
    }),
  )
}

async function synchronizeWorkspaceVersionsInLockfile() {
  const rootPackageJson = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'))
  const lockfilePath = path.join(root, 'package-lock.json')
  const lockfile = JSON.parse(await fs.readFile(lockfilePath, 'utf8'))

  for (const workspace of rootPackageJson.workspaces) {
    const workspacePackagePath = path.join(root, workspace, 'package.json')
    const workspacePackageJson = JSON.parse(await fs.readFile(workspacePackagePath, 'utf8'))
    const lockfileEntry = lockfile.packages[workspace]
    if (lockfileEntry) lockfileEntry.version = workspacePackageJson.version
  }

  await fs.writeFile(lockfilePath, `${JSON.stringify(lockfile, null, 2)}\n`)
}

async function main() {
  let temporaryChangelogCreated = false
  try {
    run(process.execPath, [changesetsBin, 'status', '--output', planPath])
    const plan = JSON.parse(await fs.readFile(planPath, 'utf8'))
    if (plan.preState?.mode === 'pre') {
      throw new Error('Changesets prerelease mode is not supported by the root changelog updater yet.')
    }
    if (plan.releases.length === 0) {
      console.log('No packages to version; the root changelog was left unchanged.')
      return
    }

    const changelog = await fs.readFile(changelogPath, 'utf8')
    const rootChangelogEntry = createRootChangelogEntry(changelog, plan)
    const dryRun = process.argv.includes('--dry-run')

    if (dryRun) {
      if (rootChangelogEntry) {
        console.log(`\nWould add this section to the root CHANGELOG.md:\n\n${rootChangelogEntry.section}`)
      } else {
        console.log('\nNo core package release is planned; the root changelog would remain unchanged.')
      }
      return
    }

    if (rootChangelogEntry) {
      await fs.writeFile(temporaryChangelogPath, rootChangelogEntry.content)
      temporaryChangelogCreated = true
    }

    run(process.execPath, [changesetsBin, 'version'])
    if (rootChangelogEntry) await synchronizeCorePackageVersions(rootChangelogEntry.version)
    await synchronizeWorkspaceVersionsInLockfile()

    if (rootChangelogEntry) {
      await fs.rename(temporaryChangelogPath, changelogPath)
      temporaryChangelogCreated = false
      console.log(`Updated root CHANGELOG.md for version ${rootChangelogEntry.version}.`)
    }
  } finally {
    await Promise.all([
      fs.rm(planPath, { force: true }),
      temporaryChangelogCreated ? fs.rm(temporaryChangelogPath, { force: true }) : Promise.resolve(),
    ])
  }
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
