import { expect, test } from 'claude-code/testing'

import { FACTIONS, wordsFor } from './lexicon'

const SPINNER = wordsFor('all').spinner
const DONE = wordsFor('all').done

const SPINNER_PROPS = {
  word: 'Sauteing',
  message: null,
  suffix: '…',
  mode: 'thinking',
} as const

test('the spinner says a Dune word, the same one on every redraw', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'Spinner' }, (_, e, next) => {
    seen.push(e.props.word)

    return next(e)
  })

  for (const surface of ['terminal', 'vscode'] as const) {
    for (let i = 0; i < 2; i++) {
      const ui = await $.ui.mount({
        plugin: 'dune-kit',
        surface,
        component: 'Spinner',
        requestId: 'main',
        props: SPINNER_PROPS,
      })
      await ui.unmount()
    }
  }

  expect(seen.length).toBeGreaterThanOrEqual(4)
  for (const word of seen) {
    expect(SPINNER).toContain(word)
  }
  expect(new Set(seen).size).toBe(1)
})

test('another engine word maps to a Dune word too', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'Spinner' }, (_, e, next) => {
    seen.push(e.props.word)

    return next(e)
  })

  for (const word of ['Clauding', 'Prestidigitating', 'Flummoxing', 'Baking']) {
    const ui = await $.ui.mount({
      plugin: 'dune-kit',
      surface: 'terminal',
      component: 'Spinner',
      requestId: 'main',
      props: { ...SPINNER_PROPS, word },
    })
    await ui.unmount()
  }

  expect(seen.length).toBeGreaterThanOrEqual(4)
  for (const word of seen) {
    expect(SPINNER).toContain(word)
  }
})

test('the desktop keeps its step description', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'Spinner' }, (_, e, next) => {
    seen.push(e.props.word)

    return next(e)
  })

  const ui = await $.ui.mount({
    plugin: 'dune-kit',
    surface: 'desktop',
    component: 'Spinner',
    props: { ...SPINNER_PROPS, word: 'Creating notes.md' },
  })
  await ui.unmount()

  expect(seen).toContain('Creating notes.md')
})

test('the closing line says a Dune past tense', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'TurnDuration' }, (_, e, next) => {
    seen.push(e.props.word)

    return next(e)
  })

  const ui = await $.ui.mount({
    plugin: 'dune-kit',
    surface: 'terminal',
    component: 'TurnDuration',
    props: { word: 'Baked', durationMs: 12_000 },
  })
  await ui.unmount()

  expect(seen.length).toBeGreaterThanOrEqual(1)
  for (const word of seen) {
    expect(DONE).toContain(word)
  }
})

test('a faction picked in /config narrows the words to its own', { options: { faction: 'fremen' } }, async ($, on) => {
  const spun: string[] = []
  const done: string[] = []
  on('ui.render', { component: 'Spinner' }, (_, e, next) => {
    spun.push(e.props.word)

    return next(e)
  })
  on('ui.render', { component: 'TurnDuration' }, (_, e, next) => {
    done.push(e.props.word)

    return next(e)
  })

  for (const word of ['Clauding', 'Prestidigitating', 'Flummoxing', 'Baking', 'Sauteing']) {
    const ui = await $.ui.mount({
      plugin: 'dune-kit',
      surface: 'terminal',
      component: 'Spinner',
      requestId: 'main',
      props: { ...SPINNER_PROPS, word },
    })
    await ui.unmount()
  }
  const line = await $.ui.mount({
    plugin: 'dune-kit',
    surface: 'terminal',
    component: 'TurnDuration',
    props: { word: 'Baked', durationMs: 4_000 },
  })
  await line.unmount()

  expect(spun.length).toBeGreaterThanOrEqual(5)
  for (const word of spun) {
    expect(wordsFor('fremen').spinner).toContain(word)
  }
  for (const word of done) {
    expect(wordsFor('fremen').done).toContain(word)
  }
})

test('the end-of-turn line can be turned off', { options: { turnLines: false } }, async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'TurnDuration' }, (_, e, next) => {
    seen.push(e.props.word)

    return next(e)
  })

  const ui = await $.ui.mount({
    plugin: 'dune-kit',
    surface: 'terminal',
    component: 'TurnDuration',
    props: { word: 'Baked', durationMs: 12_000 },
  })
  await ui.unmount()

  expect(seen).toContain('Baked')
})

test('every faction has words for both lines', () => {
  for (const faction of FACTIONS) {
    expect(wordsFor(faction).spinner.length).toBeGreaterThanOrEqual(7)
    expect(wordsFor(faction).done.length).toBeGreaterThanOrEqual(7)
  }
})
