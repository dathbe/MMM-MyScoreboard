'use strict'

const { describe, it, before } = require('node:test')
const assert = require('node:assert/strict')

const { loadFrontend, makeInstance } = require('../../helpers/load-frontend')

let def
before(() => {
  def = loadFrontend().def
})

describe('makeTeamList', () => {
  it('does not mutate the input teams array when combined with groups', () => {
    const inst = makeInstance(def)
    const configuredTeams = ['SF', 'KC', 'BUF']
    const groups = ['NFC North']

    const first = inst.makeTeamList(inst, 'NFL', configuredTeams, groups)
    const second = inst.makeTeamList(inst, 'NFL', configuredTeams, groups)

    assert.deepEqual(configuredTeams, ['SF', 'KC', 'BUF'])
    assert.deepEqual(first, ['SF', 'KC', 'BUF', 'CHI', 'DET', 'GB', 'MIN'])
    assert.deepEqual(second, first)
  })

  it('deduplicates teams overlapping between teams and groups while preserving order', () => {
    const inst = makeInstance(def)
    const result = inst.makeTeamList(inst, 'NFL', ['CHI', 'SF', 'CHI'], ['NFC North'])

    assert.deepEqual(result, ['CHI', 'SF', 'DET', 'GB', 'MIN'])
  })

  it('returns null when neither teams nor groups yield any entries', () => {
    const inst = makeInstance(def)
    assert.equal(inst.makeTeamList(inst, 'NFL', null, null), null)
    assert.equal(inst.makeTeamList(inst, 'NFL', [], []), null)
  })
})
