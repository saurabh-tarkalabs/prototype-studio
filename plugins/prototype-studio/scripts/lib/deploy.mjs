import crypto from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'
import { readBuiltPage } from './build.mjs'
import { FIREBASE_TOOLS } from './firebase.mjs'
import { saveState } from './project.mjs'
import { requireReviewedBuild } from './steps.mjs'
import { UserError } from './user-error.mjs'

const PROJECT_ID_MAX_LENGTH = 30
const RANDOM_BYTES = 3
const LIVE_CHECK_ATTEMPTS = 10
const LIVE_CHECK_DELAY_MS = 3000

/**
 * Publishes the reviewed build. Safe to run again: it reuses the same Firebase project and link.
 * `firebase` runs one Firebase command. `fetchPage` returns the text of a URL.
 */
export async function deploy({ projectDir, account, firebase, fetchPage, retryDelayMs = LIVE_CHECK_DELAY_MS }) {
  const state = requireReviewedBuild(projectDir)
  requireAccount(firebase, account, state)

  if (state.firebase?.account !== account) {
    state.firebase = { projectId: newProjectId(state.slug), account, isReady: false }
  }
  // Saved before creating, so a retry finishes this project instead of making another one.
  saveState(projectDir, state)

  const { projectId } = state.firebase
  const inProject = (...args) => firebase([...args, '--project', projectId, '--account', account])
  if (!state.firebase.isReady) {
    createFirebaseProject(firebase, projectId, account)
    state.firebase.isReady = true
    saveState(projectDir, state)
  }

  const url = ensureSite(inProject, projectId)
  inProject('deploy', '--only', 'hosting')
  await requireLivePage({ url, expected: readBuiltPage(projectDir), fetchPage, retryDelayMs })
  return url
}

function requireAccount(firebase, account, state) {
  const emails = (firebase(['login:list']) ?? []).map((login) => login.user.email)
  if (!emails.length) {
    throw new UserError(`Not signed in to Firebase. The analyst should run this in a terminal: npx -y ${FIREBASE_TOOLS} login`)
  }
  if (!emails.includes(account)) {
    throw new UserError(`Ask the analyst which Google account to use, then pass it with --account. Signed in: ${emails.join(', ')}`)
  }
  if (state.firebase?.isReady && state.firebase.account !== account) {
    throw new UserError(`This prototype was published with ${state.firebase.account}. Use that account.`)
  }
}

function newProjectId(slug) {
  const suffix = crypto.randomBytes(RANDOM_BYTES).toString('hex')
  const prefix = slug.slice(0, PROJECT_ID_MAX_LENGTH - suffix.length - 1).replace(/-+$/, '')
  return `${prefix}-${suffix}`
}

function createFirebaseProject(firebase, projectId, account) {
  try {
    firebase(['projects:create', projectId, '--display-name', projectId, '--account', account])
  } catch (error) {
    // An earlier attempt created the Google Cloud project but stopped before adding Firebase to it.
    if (!error.message.includes('already a project with ID')) throw error
    firebase(['projects:addfirebase', projectId, '--account', account])
  }
}

function ensureSite(inProject, projectId) {
  const { sites = [] } = inProject('hosting:sites:list')
  const site = sites[0] ?? inProject('hosting:sites:create', projectId)
  return site.defaultUrl
}

async function requireLivePage({ url, expected, fetchPage, retryDelayMs }) {
  for (let attempt = 1; attempt <= LIVE_CHECK_ATTEMPTS; attempt++) {
    if ((await fetchPage(url)) === expected) return
    await wait(retryDelayMs)
  }
  throw new UserError(`Published to ${url}, but the new version isn't showing yet. Wait a minute, then run "deploy" again.`)
}
