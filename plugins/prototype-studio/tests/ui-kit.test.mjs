import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

const TEMPLATE_DIR = path.resolve(import.meta.dirname, '../template')

function documentedComponents() {
  const guide = fs.readFileSync(path.join(TEMPLATE_DIR, 'docs/ui-kit.md'), 'utf8')
  const componentTables = guide.split('## Components')[1].split('### Built from other components')[0]
  return [...componentTables.matchAll(/^\| `([a-z-]+)` \|/gm)].map((match) => match[1])
}

function templateComponents() {
  return fs.readdirSync(path.join(TEMPLATE_DIR, 'src/components/ui')).map((file) => path.parse(file).name)
}

test('the UI kit guide lists exactly the components in the template', () => {
  assert.deepEqual(documentedComponents().sort(), templateComponents().sort())
})
