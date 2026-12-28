import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CLAUDE_DESIGN, FRONTEND_DESIGN, wasSkillUsedSince } from '../scripts/lib/skill-log.mjs'
import { analystTypes, claudeRuns, makeProject } from './helpers.mjs'

const LONG_AGO = '2000-01-01T00:00:00.000Z'
const FAR_FUTURE = '2999-01-01T00:00:00.000Z'

test('records a skill that Claude runs', (t) => {
  makeProject(t)
  claudeRuns('frontend-design:frontend-design')
  assert.equal(wasSkillUsedSince(FRONTEND_DESIGN, LONG_AGO), true)
})

test('records a command that the analyst types', (t) => {
  makeProject(t)
  analystTypes('design')
  assert.equal(wasSkillUsedSince(CLAUDE_DESIGN, LONG_AGO), true)
})

test('ignores similarly named skills from other plugins', (t) => {
  makeProject(t)
  claudeRuns('design:design-system')
  claudeRuns('other-plugin:design')
  assert.equal(wasSkillUsedSince(CLAUDE_DESIGN, LONG_AGO), false)
})

test('ignores use from before the given time', (t) => {
  makeProject(t)
  claudeRuns('design')
  assert.equal(wasSkillUsedSince(CLAUDE_DESIGN, FAR_FUTURE), false)
})
