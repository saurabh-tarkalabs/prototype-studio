import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export const FRONTEND_DESIGN = 'frontend-design'
export const CLAUDE_DESIGN = 'design'
export const PROTOTYPE = 'prototype'

// Full names only: other plugins also ship skills called "design" or "prototype".
const TRACKED_SKILLS = new Map([
  ['frontend-design', FRONTEND_DESIGN],
  ['frontend-design:frontend-design', FRONTEND_DESIGN],
  ['design', CLAUDE_DESIGN],
  ['prototype-studio:prototype', PROTOTYPE],
])

function logFile() {
  const home = process.env.PROTOTYPE_STUDIO_HOME ?? path.join(os.homedir(), '.prototype-studio')
  return path.join(home, 'skill-log.jsonl')
}

/** A skill reaches us through the Skill tool (Claude ran it) or a typed command (the analyst ran it). */
function skillNameFrom(hookEvent) {
  const name = hookEvent.tool_input?.skill ?? hookEvent.command_name ?? ''
  return name.replace(/^\//, '')
}

export function logSkillUse(hookEvent) {
  const skill = TRACKED_SKILLS.get(skillNameFrom(hookEvent))
  if (!skill) return
  const file = logFile()
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.appendFileSync(file, `${JSON.stringify({ skill, usedAt: new Date().toISOString() })}\n`)
}

export function wasSkillUsedSince(skill, isoTime) {
  const file = logFile()
  if (!fs.existsSync(file)) return false
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line))
    .some((entry) => entry.skill === skill && entry.usedAt >= isoTime)
}
