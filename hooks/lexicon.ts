// The words of Arrakis: the spinner's while a turn runs, the closing line's
// once it ends ("Folded space for 12s"), and the tips shown between turns.

/** The factions a person can pick in /config; `all` mixes every one. */
export const FACTIONS = ['all', 'fremen', 'atreides', 'bene-gesserit', 'mentat', 'harkonnen', 'guild'] as const

export type Faction = (typeof FACTIONS)[number]

type Words = { spinner: readonly string[]; done: readonly string[] }

/**
 * Each faction's words: `spinner` while a turn runs, before the engine's
 * ellipsis; `done` for the line that closes it, "<word> for 12s", so each one
 * lasts a while.
 */
const BY_FACTION: Record<Exclude<Faction, 'all'>, Words> = {
  fremen: {
    spinner: [
      'Walking without rhythm',
      'Riding Shai-Hulud',
      'Planting thumpers',
      'Calling the worm',
      'Watching for wormsign',
      'Sealing the stillsuit',
      'Reclaiming water',
      'Counting water rings',
      'Unsheathing the crysknife',
      'Gathering at the sietch',
      'Mapping the qanats',
      'Crossing the Deep Desert',
      'Reading the sand',
      'Terraforming Arrakis',
      'Weathering the Coriolis storm',
      'Sipping spice coffee',
    ],
    done: [
      'Walked without rhythm',
      'Rode Shai-Hulud',
      'Pounded the thumper',
      'Waited for the worm',
      'Watched for wormsign',
      'Crossed the Deep Desert',
      'Read the sand',
      'Reclaimed water',
      'Mapped the qanats',
      'Gathered at the sietch',
      'Terraformed Arrakis',
      'Weathered the Coriolis storm',
      'Sipped spice coffee',
    ],
  },
  atreides: {
    spinner: [
      'Training with the Swordmaster',
      'Shield-dancing',
      'Flying the ornithopter',
      'Running the harvester',
      'Harvesting spice',
      'Scouting the Shield Wall',
      'Dodging the hunter-seeker',
      'Hiding from the Sardaukar',
      'Holding Arrakeen',
      'Raising the hawk banner',
      'Playing the baliset',
      'Following the Golden Path',
    ],
    done: [
      'Trained with the Swordmaster',
      'Sparred with shields',
      'Flew the ornithopter',
      'Ran the harvester',
      'Harvested spice',
      'Held Arrakeen',
      'Hid from the Sardaukar',
      'Hid from the hunter-seeker',
      'Played the baliset',
      'Walked the Golden Path',
    ],
  },
  'bene-gesserit': {
    spinner: [
      'Reciting the Litany',
      'Facing the gom jabbar',
      'Using the Voice',
      'Consulting the Truthsayer',
      'Scheming with the Sisterhood',
      'Weighing the bloodlines',
      'Practicing prana-bindu',
      'Drinking the Water of Life',
      'Searching Other Memory',
      'Testing for humanity',
      'Kwisatz Haderaching',
    ],
    done: [
      'Recited the Litany',
      'Endured the gom jabbar',
      'Trained the Voice',
      'Schemed with the Sisterhood',
      'Tranced on the Water of Life',
      'Weighed the bloodlines',
      'Practiced prana-bindu',
      'Searched Other Memory',
    ],
  },
  mentat: {
    spinner: [
      'Mentat-computing',
      'Sipping sapho juice',
      'Running the projections',
      'Weighing probabilities',
      'Computing the odds',
      'Sifting the data',
      'Modeling the outcomes',
      'Cross-checking the facts',
      'Drawing conclusions',
    ],
    done: [
      'Mentat-computed',
      'Sipped sapho juice',
      'Ran the projections',
      'Weighed the probabilities',
      'Sifted the data',
      'Modeled the outcomes',
      'Cross-checked the facts',
    ],
  },
  harkonnen: {
    spinner: [
      'Plotting on Giedi Prime',
      'Floating on suspensors',
      'Squeezing the spice quotas',
      'Sending the hunter-seeker',
      'Planting a traitor',
      'Scheming with Piter',
      'Counting spice profits',
      'Taxing Arrakeen',
      'Declaring kanly',
      'Sharpening the poisoned needle',
    ],
    done: [
      'Plotted on Giedi Prime',
      'Floated on suspensors',
      'Squeezed the spice quotas',
      'Schemed with Piter',
      'Counted spice profits',
      'Taxed Arrakeen',
      'Plotted the betrayal',
    ],
  },
  guild: {
    spinner: [
      'Folding space',
      'Navigating the Heighliner',
      'Seeking prescience',
      'Breathing melange gas',
      'Charting a safe path',
      'Plotting the jump',
      'Steering through the void',
      'Haggling over passage',
      'Spice-trancing',
      'Tasting the melange',
    ],
    done: [
      'Folded space',
      'Navigated the Heighliner',
      'Searched the future',
      'Breathed melange gas',
      'Charted a safe path',
      'Steered through the void',
      'Haggled over passage',
      'Spice-tranced',
    ],
  },
}

/** The words for a faction; `all`, or a value from an older version, mixes every one. */
export function wordsFor(faction: string): Words {
  const one = BY_FACTION[faction as Exclude<Faction, 'all'>]
  if (one !== undefined) {
    return one
  }
  const every = Object.values(BY_FACTION)

  return { spinner: every.flatMap(w => w.spinner), done: every.flatMap(w => w.done) }
}

/** Every other tip between turns; the rest stay the engine's own. */
export const TIPS: readonly { label: string; text: string }[] = [
  { label: 'Litany Against Fear', text: 'Fear is the mind-killer.' },
  { label: 'Princess Irulan', text: 'A beginning is the time for taking the most delicate care that the balances are correct.' },
  { label: 'Fremen wisdom', text: 'Walk without rhythm on open sand.' },
  { label: 'Mentat', text: 'A Mentat runs the tests before declaring victory.' },
  { label: 'Fremen wisdom', text: 'Waste nothing: not water, not tokens. /compact reclaims context like a stillsuit.' },
  { label: 'Fremen wisdom', text: 'Plant a thumper: Esc stops the worm mid-turn.' },
  { label: 'Bene Gesserit', text: 'Prescience is a plan. Shift+Tab into plan mode before a long journey.' },
  { label: 'Truthsayer', text: 'A Truthsayer reads the diff before the commit.' },
  { label: 'Swordmaster', text: 'Shields stop the slow blade. Permissions stop the fast rm -rf.' },
  { label: 'Spacing Guild', text: 'The Guild navigates by prescience. You can navigate by git log.' },
  { label: 'Golden Path', text: 'The Golden Path is long. Walk it in small, tested steps.' },
  { label: 'Sietch Tabr', text: 'Return to the sietch: /resume picks up an earlier session.' },
  { label: 'Kanly', text: 'Kanly has its forms. So does your CLAUDE.md.' },
]

/**
 * The same index for the same text, so a word the engine sampled once for a
 * turn maps to one Dune word for the whole turn, however often it redraws.
 */
export function pick<T>(list: readonly T[], seed: string): T {
  let hash = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }

  return list[(hash >>> 0) % list.length] as T
}
