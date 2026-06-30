import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const myNamePath = join(projectRoot, 'src', 'components', 'MyName.vue')
const appPath = join(projectRoot, 'src', 'App.vue')

test('MyName component shows Ziyue Zhang on the welcome page', () => {
  assert.ok(existsSync(myNamePath), 'src/components/MyName.vue should exist')

  const myName = readFileSync(myNamePath, 'utf8')
  assert.match(myName, /Ziyue Zhang/, 'MyName.vue should render the name Ziyue Zhang')

  const app = readFileSync(appPath, 'utf8')
  assert.match(app, /import MyName from '\.\/components\/MyName\.vue'/)
  assert.match(app, /<MyName\s*\/>/)
})
