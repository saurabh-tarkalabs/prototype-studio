import { run } from './shell.mjs'

// Pinned so a new major release can't break analysts without warning.
export const FIREBASE_TOOLS = 'firebase-tools@16'

export class FirebaseError extends Error {}

/** Runs one Firebase command and returns its result. Never log the result: login:list includes tokens. */
export function runFirebase(args, { cwd }) {
  const { stdout, stderr } = run('npx', ['-y', FIREBASE_TOOLS, ...args, '--json', '--non-interactive'], { cwd })
  const response = parseResponse(stdout)
  if (response?.status === 'success') return response.result
  throw new FirebaseError(response?.error ?? (stderr.trim() || 'Firebase gave no response.'))
}

/** Firebase can print progress lines before its JSON. */
function parseResponse(stdout) {
  const start = stdout.search(/^\{/m)
  if (start === -1) return undefined
  try {
    return JSON.parse(stdout.slice(start))
  } catch {
    return undefined
  }
}
