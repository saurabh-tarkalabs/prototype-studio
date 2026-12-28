import path from 'node:path'
import { parseArgs } from 'node:util'
import { deploy } from './lib/deploy.mjs'
import { FirebaseError, runFirebase } from './lib/firebase.mjs'
import { createProject, loadState } from './lib/project.mjs'
import { run } from './lib/shell.mjs'
import { PROTOTYPE, wasSkillUsedSince } from './lib/skill-log.mjs'
import { completeStep, nextStep } from './lib/steps.mjs'
import { UserError } from './lib/user-error.mjs'

const MINIMUM_NODE_MAJOR = 22
const HOOK_CHECK_WINDOW_MS = 60 * 60 * 1000
const USAGE = `Usage:
  studio.mjs doctor
  studio.mjs init <project-folder>
  studio.mjs status <project-folder>
  studio.mjs complete <project-folder> <step> [--url <claude-design-link>]
  studio.mjs deploy <project-folder> --account <email>`

const COMMANDS = {
  doctor: checkComputer,
  init: initProject,
  status: printStatus,
  complete: completeProjectStep,
  deploy: deployProject,
}

function checkComputer() {
  const nodeMajor = Number(process.versions.node.split('.')[0])
  if (nodeMajor < MINIMUM_NODE_MAJOR) {
    throw new UserError(`Node ${process.versions.node} is too old. Install the LTS version from https://nodejs.org.`)
  }
  const windowStart = new Date(Date.now() - HOOK_CHECK_WINDOW_MS).toISOString()
  if (!wasSkillUsedSince(PROTOTYPE, windowStart)) {
    throw new UserError(
      "The plugin's hook isn't running. The analyst should type /reload-plugins, then /prototype-studio:prototype.",
    )
  }
  console.log('Ready: Node and the plugin hook both work.')
}

function initProject({ projectDir }) {
  createProject(projectDir)
  console.log('Installing the prototype template...')
  const { status, stderr } = run('npm', ['ci', '--no-fund', '--no-audit'], { cwd: projectDir })
  if (status !== 0) {
    throw new UserError(`Created ${projectDir}, but npm could not install its packages. Run "npm ci" there.\n${stderr}`)
  }
  printStatus({ projectDir })
}

function printStatus({ projectDir }) {
  const state = loadState(projectDir)
  console.log(JSON.stringify({ project: projectDir, nextStep: nextStep(state), ...state }, null, 2))
}

function completeProjectStep({ projectDir, step, options }) {
  const state = completeStep(projectDir, step, options)
  console.log(`"${step}" is done. Next: ${nextStep(state)}.`)
}

async function deployProject({ projectDir, options }) {
  const url = await deploy({
    projectDir,
    account: options.account,
    firebase: (args) => runFirebase(args, { cwd: projectDir }),
    fetchPage: async (address) => (await fetch(address, { cache: 'no-store' })).text(),
  })
  console.log(`Live: ${url}`)
}

async function main() {
  const { positionals, values: options } = parseArgs({
    allowPositionals: true,
    options: { url: { type: 'string' }, account: { type: 'string' } },
  })
  const [commandName, folder, step] = positionals
  const command = COMMANDS[commandName]
  if (!command || (commandName !== 'doctor' && !folder)) throw new UserError(USAGE)
  await command({ projectDir: path.resolve(folder ?? '.'), step, options })
}

try {
  await main()
} catch (error) {
  const isExpected = error instanceof UserError || error instanceof FirebaseError
  console.error(isExpected ? error.message : error)
  process.exitCode = 1
}
