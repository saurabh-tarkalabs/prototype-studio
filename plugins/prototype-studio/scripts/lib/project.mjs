import fs from 'node:fs'
import path from 'node:path'
import { UserError } from './user-error.mjs'

const TEMPLATE_DIR = path.resolve(import.meta.dirname, '../../template')
const NOT_COPIED = new Set(['node_modules', 'dist'])
const SLUG_PATTERN = /^[a-z][a-z0-9-]{1,28}[a-z0-9]$/

const stateFile = (projectDir) => path.join(projectDir, '.studio', 'state.json')

export function createProject(projectDir) {
  const slug = path.basename(projectDir)
  if (!SLUG_PATTERN.test(slug)) {
    throw new UserError(
      `"${slug}" can't be used as a project name. Use 3 to 30 lowercase letters, numbers and hyphens, starting with a letter.`,
    )
  }
  if (fs.existsSync(projectDir)) {
    throw new UserError(`${projectDir} already exists. Run "status" on it to resume, or pick another name.`)
  }
  fs.cpSync(TEMPLATE_DIR, projectDir, {
    recursive: true,
    filter: (source) => !NOT_COPIED.has(path.relative(TEMPLATE_DIR, source)),
  })
  saveState(projectDir, { slug, steps: {} })
}

export function loadState(projectDir) {
  const file = stateFile(projectDir)
  if (!fs.existsSync(file)) {
    throw new UserError(`${projectDir} is not a Prototype Studio project. Create one with "init".`)
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

export function saveState(projectDir, state) {
  const file = stateFile(projectDir)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, `${JSON.stringify(state, null, 2)}\n`)
}
