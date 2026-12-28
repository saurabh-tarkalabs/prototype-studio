import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadState } from '../scripts/lib/project.mjs'
import { completeStep, requireReviewedBuild } from '../scripts/lib/steps.mjs'
import { claudeRuns, completeBrief, makeProject, writeFile } from './helpers.mjs'

const CANVAS_URL = 'https://claude.ai/code/artifact/123'

test('brief passes when every section is filled in', (t) => {
  const projectDir = makeProject(t)
  writeFile(projectDir, 'brief.md', completeBrief)
  assert.ok(completeStep(projectDir, 'brief').steps.brief.completedAt)
})

test('brief names the sections that are empty', (t) => {
  const projectDir = makeProject(t)
  writeFile(projectDir, 'brief.md', completeBrief.replace('## Users\nClear answer.', '## Users\n'))
  assert.throws(() => completeStep(projectDir, 'brief'), /sections: Users\./)
})

test('brief rejects unfinished answers', (t) => {
  const projectDir = makeProject(t)
  writeFile(projectDir, 'brief.md', completeBrief.replace('Clear answer.', 'TBD'))
  assert.throws(() => completeStep(projectDir, 'brief'), /still contains "TBD"/)
})

test('a step cannot run before the one ahead of it', (t) => {
  const projectDir = makeProject(t)
  assert.throws(() => completeStep(projectDir, 'canvas', { url: CANVAS_URL }), /Finish the "brief" step/)
})

test('direction requires the frontend-design skill', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'brief' })
  writeFile(projectDir, 'design/direction.md', 'Calm and precise.')
  assert.throws(() => completeStep(projectDir, 'direction'), /Use the frontend-design skill/)
  claudeRuns('frontend-design:frontend-design')
  assert.ok(completeStep(projectDir, 'direction').steps.direction)
})

test('canvas requires Claude Design', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'direction' })
  assert.throws(() => completeStep(projectDir, 'canvas', { url: CANVAS_URL }), /Use Claude Design/)
  claudeRuns('design')
  assert.equal(completeStep(projectDir, 'canvas', { url: CANVAS_URL }).steps.canvas.url, CANVAS_URL)
})

for (const url of [undefined, 'not a link', 'https://claude.ai.evil.test/artifact/1', 'https://claude.ai/chat/1']) {
  test(`canvas rejects the link ${url}`, (t) => {
    const projectDir = makeProject(t, { doneThrough: 'direction' })
    claudeRuns('design')
    assert.throws(() => completeStep(projectDir, 'canvas', { url }), /Pass the Claude Design link/)
  })
}

test('design requires a saved file for every screen', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'canvas' })
  writeFile(projectDir, 'design/screens.json', '[{"name":"Inbox","file":"inbox.html","route":"/"}]')
  assert.throws(() => completeStep(projectDir, 'design'), /inbox\.html is missing/)
  writeFile(projectDir, 'design/inbox.html', '<main>Inbox</main>')
  assert.ok(completeStep(projectDir, 'design').steps.design)
})

test('design rejects an empty screen list', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'canvas' })
  writeFile(projectDir, 'design/screens.json', '[]')
  assert.throws(() => completeStep(projectDir, 'design'), /must be a list/)
})

test('build requires frontend-design again after the design is approved', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'design' })
  assert.throws(() => completeStep(projectDir, 'build'), /Use the frontend-design skill to build/)
})

test('build requires an implementation plan', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'design' })
  writeFile(projectDir, 'docs/plans/.gitkeep', '')
  claudeRuns('frontend-design')
  assert.throws(() => completeStep(projectDir, 'build'), /implementation plan/)
})

test('redoing a step reopens the steps after it', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  writeFile(projectDir, 'brief.md', completeBrief)
  completeStep(projectDir, 'brief')
  assert.deepEqual(Object.keys(loadState(projectDir).steps), ['brief'])
})

test('deploy is blocked until the prototype is reviewed', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'build' })
  assert.throws(() => requireReviewedBuild(projectDir), /Finish the "review" step/)
})

test('deploy is blocked when the build changed after review', (t) => {
  const projectDir = makeProject(t, { doneThrough: 'review' })
  writeFile(projectDir, 'dist/index.html', '<html>changed</html>')
  assert.throws(() => requireReviewedBuild(projectDir), /build changed/)
})
