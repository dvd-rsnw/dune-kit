import { expect, test } from 'claude-code/testing'

import { TIPS } from './lexicon'

test("with tips on, every other tip is a Dune one", { options: { tips: true } }, async ($, on) => {
  on('ui.tip', () => ({ id: 'engine-tip' }))

  const answers = []
  for (let i = 0; i < 4; i++) {
    answers.push(
      await $.ui.tip({ candidates: [{ id: 'engine-tip', source: 'shipped', priority: 0, sessionsSinceShown: 0 }] }),
    )
  }

  expect(answers[1]?.id).toBe('engine-tip')
  expect(answers[3]?.id).toBe('engine-tip')
  for (const answer of [answers[0], answers[2]]) {
    expect(answer?.id).toMatch(/^dune\.\d+$/)
    expect(TIPS.map(t => t.text)).toContain(answer?.text)
  }
  expect(answers[0]?.id).not.toBe(answers[2]?.id)
})

test('every Dune tip fits what a tip may be', () => {
  for (const tip of TIPS) {
    expect(tip.text.length).toBeGreaterThan(0)
    expect(tip.text.length).toBeLessThanOrEqual(500)
    expect(tip.label.length).toBeLessThanOrEqual(40)
    expect(/[\u0000-\u001f\u007f]/.test(tip.text + tip.label)).toBe(false)
  }
})

test('the Dune tips are off by default', async ($, on) => {
  on('ui.tip', () => ({ id: 'engine-tip' }))

  for (let i = 0; i < 3; i++) {
    const answer = await $.ui.tip({
      candidates: [{ id: 'engine-tip', source: 'shipped', priority: 0, sessionsSinceShown: 0 }],
    })
    expect(answer.id).toBe('engine-tip')
  }
})
