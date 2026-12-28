import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { run } from './shell.mjs'
import { UserError } from './user-error.mjs'

const builtPage = (projectDir) => path.join(projectDir, 'dist', 'index.html')

export function buildProject(projectDir) {
  const { status, stdout, stderr } = run('npm', ['run', 'build'], { cwd: projectDir })
  if (status !== 0) throw new UserError(`The build failed. Fix this and try again:\n${stdout}${stderr}`)
}

export function readBuiltPage(projectDir) {
  const file = builtPage(projectDir)
  if (!fs.existsSync(file)) throw new UserError('There is no build yet. Run "complete build".')
  return fs.readFileSync(file, 'utf8')
}

/** index.html names every script and style by content hash, so it identifies the whole build. */
export function buildFingerprint(projectDir) {
  return crypto.createHash('sha256').update(readBuiltPage(projectDir)).digest('hex')
}
