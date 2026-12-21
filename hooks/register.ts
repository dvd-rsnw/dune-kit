import type { Register } from 'claude-code'

import { TIPS, pick, wordsFor } from './lexicon'
import { LOOK, UNPAINTED } from './look'

export const register: Register = (on, options) => {
  // The /config rows (userConfig): a change reloads the module with new values.
  const words = wordsFor(String(options.faction ?? 'all'))
  const hasTurnLines = options.turnLines !== false
  const hasTips = options.tips === true

  // The sand-and-spice look, which the desktop and mobile apps draw. The
  // terminal draws no look, so there `isDrawn` is false and nothing changes.
  on('session.start', async ($, e, next) => {
    if (UNPAINTED !== undefined) {
      $.ui.log(`dune-kit: ${UNPAINTED}`)
    }
    try {
      await $.theme.set(LOOK)
    } catch (error) {
      $.ui.toast(`dune-kit: the Arrakis look was not set: ${String(error)}`)
    }

    return next(e)
  })

  // The spinner's word while a turn runs. The engine samples one word per
  // turn; hashing it keeps the Dune word steady through every redraw. On the
  // desktop the word describes the current step (`Creating notes.md`), so
  // only the terminal and VS Code get the Dune word.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'vscode') {
      return next(e)
    }

    const word = pick(words.spinner, `${e.requestId}:${e.props.word}`)

    return next({ ...e, props: { ...e.props, word } })
  })

  // The line that closes a turn: "Folded space for 12s".
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) => {
    if (!hasTurnLines) {
      return next(e)
    }

    const word = pick(words.done, `${e.props.word}:${e.props.durationMs}`)

    return next({ ...e, props: { ...e.props, word } })
  })

  // With tips on, every other tip between turns is a Dune one; the rest stay
  // the engine's. Off by default.
  let tipsAsked = 0
  let nextTip = Math.floor(Math.random() * TIPS.length)

  on('ui.tip', ($, e, next) => {
    tipsAsked += 1
    if (!hasTips || tipsAsked % 2 === 0) {
      return next(e)
    }

    const tip = TIPS[nextTip % TIPS.length]!
    const id = `dune.${nextTip % TIPS.length}`
    nextTip += 1

    return { id, text: tip.text, label: tip.label }
  })
}
