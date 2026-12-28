import fs from 'node:fs'
import { logSkillUse } from './lib/skill-log.mjs'

const STDIN = 0
logSkillUse(JSON.parse(fs.readFileSync(STDIN, 'utf8')))
