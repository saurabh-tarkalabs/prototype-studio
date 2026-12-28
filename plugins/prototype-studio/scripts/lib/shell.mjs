import { spawnSync } from 'node:child_process'

// npm and npx are .cmd files on Windows, which only start through a shell.
// Callers must therefore pass arguments without spaces or shell characters.
const NEEDS_SHELL = process.platform === 'win32'

export function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', shell: NEEDS_SHELL, ...options })
  if (result.error) throw result.error
  return result
}
