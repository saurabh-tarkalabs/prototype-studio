import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { createProject } from '../scripts/lib/project.mjs'
import { makeTempDir } from './helpers.mjs'

const SCRIPTS = path.resolve(import.meta.dirname, '../scripts')

function runScript(script, args, { home, input } = {}) {
  return spawnSync(process.execPath, [path.join(SCRIPTS, script), ...args], {
    encoding: 'utf8',
    input,
    env: { ...process.env, PROTOTYPE_STUDIO_HOME: home },
  })
}

test('a new project has the template but not its installed packages', (t) => {
  const projectDir = path.join(makeTempDir(t), 'acme-claims')
  createProject(projectDir)
  assert.ok(fs.existsSync(path.join(projectDir, 'CLAUDE.md')))
  assert.ok(fs.existsSync(path.join(projectDir, 'docs/engineering-guidelines.md')))
  assert.equal(fs.existsSync(path.join(projectDir, 'node_modules')), false)
})

test('init refuses to overwrite an existing folder', (t) => {
  const projectDir = path.join(makeTempDir(t), 'acme-claims')
  fs.mkdirSync(projectDir)
  assert.throws(() => createProject(projectDir), /already exists/)
})

test('init refuses names that Firebase would reject', (t) => {
  assert.throws(() => createProject(path.join(makeTempDir(t), 'Acme Claims')), /can't be used/)
})

test('doctor passes only once the hook has seen the skill', (t) => {
  const home = makeTempDir(t)
  assert.match(runScript('studio.mjs', ['doctor'], { home }).stderr, /hook isn't running/)
  const input = JSON.stringify({ command_name: 'prototype-studio:prototype' })
  assert.equal(runScript('log-skill.mjs', [], { home, input }).status, 0)
  assert.equal(runScript('studio.mjs', ['doctor'], { home }).status, 0)
})

test('an unknown command prints the usage and fails', () => {
  const result = runScript('studio.mjs', ['nonsense'])
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Usage:/)
})
