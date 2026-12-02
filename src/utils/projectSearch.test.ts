import assert from 'node:assert/strict'
import test from 'node:test'
import { matchesProjectSearch } from './projectSearch'

const project = { name: '知径', path: 'E:\\Projects\\learning', type: 'node', tags: ['Next.js'], git: { branch: 'feature/records' } }

test('a pasted path matches regardless of separators, casing or surrounding spaces', () => {
  assert.ok(matchesProjectSearch(project, '  e:/PROJECTS/learning  '))
})

test('all search words must match the project, including its current branch', () => {
  assert.ok(matchesProjectSearch(project, '知径 next feature/records'))
  assert.ok(matchesProjectSearch(project, 'node'))
  assert.equal(matchesProjectSearch(project, '知径 archive'), false)
  assert.equal(matchesProjectSearch({ ...project, git: null }, 'feature/records'), false)
  assert.ok(matchesProjectSearch({ ...project, git: null }, '   '))
})
