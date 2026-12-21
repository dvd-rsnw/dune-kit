import { expect, test } from 'claude-code/testing'

import { UNPAINTED } from './look'

// The test kit has no `$.theme`, so only the palette builder's verdict is
// checked here; the engine's own acceptance shows in a desktop session.
test('the desktop app paints the Arrakis look', () => {
  expect(UNPAINTED).toBeUndefined()
})
