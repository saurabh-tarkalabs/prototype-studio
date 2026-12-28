import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { buildFingerprint } from '../scripts/lib/build.mjs'
import { saveState } from '../scripts/lib/project.mjs'
import { BRIEF_SECTIONS, STEP_NAMES } from '../scripts/lib/steps.mjs'
import { logSkillUse } from '../scripts/lib/skill-log.mjs'

export const BUILT_PAGE = '<html>reviewed build</html>'
export const completeBrief = BRIEF_SECTIONS.map((heading) => `## ${heading}\nClear answer.\n`).join('\n')

export function makeTempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-'))
  t.after(() => fs.rmSync(dir, { recursive: true }))
  return dir
}

/** A project folder with its own empty skill log. `doneThrough` marks that step and all before it done. */
export function makeProject(t, { doneThrough } = {}) {
  const projectDir = makeTempDir(t)
  process.env.PROTOTYPE_STUDIO_HOME = path.join(projectDir, 'studio-home')
  writeFile(projectDir, 'dist/index.html', BUILT_PAGE)
  const doneSteps = STEP_NAMES.slice(0, STEP_NAMES.indexOf(doneThrough) + 1)
  const completedAt = new Date().toISOString()
  const steps = Object.fromEntries(doneSteps.map((name) => [name, { completedAt }]))
  if (steps.build) steps.build.fingerprint = buildFingerprint(projectDir)
  saveState(projectDir, { slug: 'acme-claims', steps })
  return projectDir
}

export function writeFile(projectDir, relativePath, text) {
  const file = path.join(projectDir, relativePath)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

export const claudeRuns = (skill) => logSkillUse({ hook_event_name: 'PostToolUse', tool_input: { skill } })
export const analystTypes = (command) =>
  logSkillUse({ hook_event_name: 'UserPromptExpansion', command_name: command })
