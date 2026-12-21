import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Arrakis: pale sand at noon, a spice-lit sietch at night. Melange orange
// leads; blue-within-blue (the Fremen's eyes) is the second accent.
const { theme, problems } = makeColors({
  label: 'Arrakis',
  roles: {
    accent: '#b8571a', // melange
    danger: '#a93426', // Harkonnen red
    success: '#4d6e2e', // Kynes' green
    warning: '#b07a16', // desert gold
    pro: '#2a64a0', // blue-within-blue
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ece1ca',
        'surface-1': '#f1e8d5',
        'surface-2': '#f7f0e2',
        'text-primary': '#26180d',
        'text-secondary': '#4f3b2a',
        'text-muted': '#644e3c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#18110b',
        'surface-1': '#201710',
        'surface-2': '#281d14',
        'surface-3': '#2f2318',
        'text-primary': '#f2e4cc',
        'text-secondary': '#d4c0a0',
        'text-muted': '#b09a7c',
      },
    },
  },
})

/** The desktop and mobile apps' look: the palette over a faint gradient, panel sand fading to page sand. */
export const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { gradient: { stops: ['surface-2', 'surface-0'], angle: 180 } },
}

/** The line that would stop the desktop app painting the look, if any. */
export const UNPAINTED = problems.find(line => line.startsWith("Desktop won't paint"))
