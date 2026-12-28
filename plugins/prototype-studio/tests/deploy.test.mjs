import assert from 'node:assert/strict'
import { test } from 'node:test'
import { deploy } from '../scripts/lib/deploy.mjs'
import { loadState } from '../scripts/lib/project.mjs'
import { BUILT_PAGE, makeProject } from './helpers.mjs'

const ACCOUNT = 'analyst@example.com'
const SITE = { defaultUrl: 'https://acme.web.app' }

/** Stands in for the Firebase command line. `replies` overrides the answer for a command. */
function fakeFirebase(replies = {}) {
  const calls = []
  const answers = {
    'login:list': () => [{ user: { email: ACCOUNT } }],
    'hosting:sites:list': () => ({ sites: [SITE] }),
    ...replies,
  }
  const firebase = (args) => {
    calls.push(args)
    return answers[args[0]]?.()
  }
  return { firebase, countOf: (command) => calls.filter(([name]) => name === command).length }
}

const deployWith = (projectDir, firebase, overrides) =>
  deploy({ projectDir, account: ACCOUNT, firebase, fetchPage: async () => BUILT_PAGE, retryDelayMs: 0, ...overrides })

const fail = (message) => () => {
  throw new Error(message)
}

test('creates a project, publishes and returns the live link', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase, countOf } = fakeFirebase()
  assert.equal(await deployWith(projectDir, firebase), SITE.defaultUrl)
  assert.equal(countOf('projects:create'), 1)
  assert.match(loadState(projectDir).firebase.projectId, /^acme-claims-[0-9a-f]{6}$/)
})

test('publishing again reuses the same project', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase, countOf } = fakeFirebase()
  await deployWith(projectDir, firebase)
  await deployWith(projectDir, firebase)
  assert.equal(countOf('projects:create'), 1)
  assert.equal(countOf('deploy'), 2)
})

test('creates the hosting site when the new project has none', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase } = fakeFirebase({ 'hosting:sites:list': () => ({ sites: [] }), 'hosting:sites:create': () => SITE })
  assert.equal(await deployWith(projectDir, firebase), SITE.defaultUrl)
})

test('a retry finishes the half-created project instead of making another', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const blocked = fakeFirebase({ 'projects:create': fail('has not accepted the Firebase Terms of Service') })
  await assert.rejects(deployWith(projectDir, blocked.firebase), /Terms of Service/)
  const { projectId } = loadState(projectDir).firebase

  const retry = fakeFirebase({ 'projects:create': fail(`there is already a project with ID ${projectId}`) })
  await deployWith(projectDir, retry.firebase)
  assert.equal(retry.countOf('projects:addfirebase'), 1)
  assert.equal(loadState(projectDir).firebase.projectId, projectId)
})

test('asks the analyst to sign in when nobody is', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase } = fakeFirebase({ 'login:list': () => undefined })
  await assert.rejects(deployWith(projectDir, firebase), /firebase-tools@16 login/)
})

test('creates nothing until the analyst picks an account', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase, countOf } = fakeFirebase()
  await assert.rejects(deployWith(projectDir, firebase, { account: undefined }), /which Google account/)
  assert.equal(countOf('projects:create'), 0)
})

test('reports when the live page is not the reviewed build', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const { firebase } = fakeFirebase()
  await assert.rejects(deployWith(projectDir, firebase, { fetchPage: async () => 'old page' }), /isn't showing yet/)
})

test('a different account can be used if the first one never got a project', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const otherAccount = 'other@example.com'
  const logins = { 'login:list': () => [{ user: { email: ACCOUNT } }, { user: { email: otherAccount } }] }
  const blocked = fakeFirebase({ ...logins, 'projects:create': fail('Failed to create project') })
  await assert.rejects(deployWith(projectDir, blocked.firebase))

  await deployWith(projectDir, fakeFirebase(logins).firebase, { account: otherAccount })
  assert.equal(loadState(projectDir).firebase.account, otherAccount)
})

test('a published prototype stays with its original account', async (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  const otherAccount = 'other@example.com'
  const logins = { 'login:list': () => [{ user: { email: ACCOUNT } }, { user: { email: otherAccount } }] }
  const { firebase } = fakeFirebase(logins)
  await deployWith(projectDir, firebase)
  await assert.rejects(deployWith(projectDir, firebase, { account: otherAccount }), /Use that account/)
})
