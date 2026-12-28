import fs from 'node:fs'
import path from 'node:path'
import { buildFingerprint, buildProject } from './build.mjs'
import { loadState, saveState } from './project.mjs'
import { CLAUDE_DESIGN, FRONTEND_DESIGN, wasSkillUsedSince } from './skill-log.mjs'
import { UserError } from './user-error.mjs'

export const BRIEF_SECTIONS = [
  'Customer',
  'Users',
  'Problem',
  'Current process',
  'Workflow',
  'Data',
  'Exceptions',
  'Success',
  'Out of scope',
  'Assumptions',
]
const UNFINISHED = /\b(TBD|TODO)\b|\?\?\?/i

const STEP_CHECKS = {
  brief: checkBrief,
  direction: checkDirection,
  canvas: checkCanvas,
  design: checkDesign,
  build: checkBuild,
  review: checkReview,
}
export const STEP_NAMES = Object.keys(STEP_CHECKS)

export function nextStep(state) {
  return STEP_NAMES.find((name) => !state.steps[name]) ?? 'deploy'
}

/** Marks a step done if its check passes. Redoing a step reopens every step after it. */
export function completeStep(projectDir, name, options = {}) {
  if (!STEP_CHECKS[name]) throw new UserError(`Unknown step "${name}". Steps: ${STEP_NAMES.join(', ')}.`)
  const state = loadState(projectDir)
  const earlierSteps = STEP_NAMES.slice(0, STEP_NAMES.indexOf(name))
  requireSteps(state, earlierSteps)

  const details = STEP_CHECKS[name]({ projectDir, state, options })
  const keptSteps = Object.fromEntries(earlierSteps.map((step) => [step, state.steps[step]]))
  state.steps = { ...keptSteps, [name]: { ...details, completedAt: new Date().toISOString() } }
  saveState(projectDir, state)
  return state
}

export function requireReviewedBuild(projectDir) {
  const state = loadState(projectDir)
  requireSteps(state, STEP_NAMES)
  requireUnchangedBuild(projectDir, state)
  return state
}

function requireSteps(state, names) {
  const missing = names.find((name) => !state.steps[name])
  if (missing) throw new UserError(`Finish the "${missing}" step first.`)
}

function requireUnchangedBuild(projectDir, state) {
  if (buildFingerprint(projectDir) !== state.steps.build.fingerprint) {
    throw new UserError('The build changed since the "build" step. Run "complete build" and review it again.')
  }
}

function requireSkill(skill, since, howToUseIt) {
  if (wasSkillUsedSince(skill, since)) return
  throw new UserError(
    `${howToUseIt} If you just did, the plugin's hook isn't running: the analyst should type /reload-plugins, then repeat it.`,
  )
}

function readProjectFile(projectDir, relativePath) {
  const file = path.join(projectDir, relativePath)
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : ''
  if (!text) throw new UserError(`${relativePath} is missing or empty.`)
  return text
}

function parseSections(markdown) {
  return new Map(
    markdown
      .split(/^## /m)
      .slice(1)
      .map((section) => {
        const [heading, ...body] = section.split('\n')
        return [heading.trim(), body.join('\n').trim()]
      }),
  )
}

function checkBrief({ projectDir }) {
  const brief = readProjectFile(projectDir, 'brief.md')
  const sections = parseSections(brief)
  const empty = BRIEF_SECTIONS.filter((heading) => !sections.get(heading))
  if (empty.length) throw new UserError(`brief.md still needs these "## " sections: ${empty.join(', ')}.`)
  const unfinished = brief.match(UNFINISHED)
  if (unfinished) throw new UserError(`brief.md still contains "${unfinished[0]}". Ask the analyst, then fill it in.`)
}

function checkDirection({ projectDir, state }) {
  requireSkill(FRONTEND_DESIGN, state.steps.brief.completedAt, 'Use the frontend-design skill to set the visual direction.')
  readProjectFile(projectDir, 'design/direction.md')
}

function checkCanvas({ state, options }) {
  requireSkill(CLAUDE_DESIGN, state.steps.direction.completedAt, 'Use Claude Design (/design) to draw the screens.')
  const url = URL.parse(options.url ?? '')
  if (url?.origin !== 'https://claude.ai' || !url.pathname.includes('/artifact')) {
    throw new UserError('Pass the Claude Design link with --url. It starts with https://claude.ai/ and contains /artifact.')
  }
  return { url: url.href }
}

function checkDesign({ projectDir }) {
  const screens = parseScreens(readProjectFile(projectDir, 'design/screens.json'))
  screens.forEach((screen) => readProjectFile(projectDir, path.join('design', screen.file)))
}

function parseScreens(json) {
  const expected = 'design/screens.json must be a list like [{"name": "Inbox", "file": "inbox.html", "route": "/inbox"}].'
  let screens
  try {
    screens = JSON.parse(json)
  } catch (cause) {
    throw new UserError(expected, { cause })
  }
  const isValid = Array.isArray(screens) && screens.length > 0 && screens.every((s) => s.name && s.file && s.route)
  if (!isValid) throw new UserError(expected)
  return screens
}

function checkBuild({ projectDir, state }) {
  requireSkill(FRONTEND_DESIGN, state.steps.design.completedAt, 'Use the frontend-design skill to build the approved screens.')
  const plans = fs.readdirSync(path.join(projectDir, 'docs', 'plans')).filter((file) => file.endsWith('.md'))
  if (!plans.length) throw new UserError('Write the implementation plan in docs/plans/ first.')
  buildProject(projectDir)
  return { fingerprint: buildFingerprint(projectDir) }
}

function checkReview({ projectDir, state }) {
  requireUnchangedBuild(projectDir, state)
}
