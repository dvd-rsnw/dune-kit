# Dune kit for Claude Code

*Arrakis for your terminal.* A Claude Code plugin that swaps the spinner's whimsical verbs for Dune ones, gives every turn a Dune closing line, and paints Claude Code in sand and spice.

```
✻ Riding Shai-Hulud…
...
✻ Folded space for 12s
```

## What's in it

- **Spinner phrases.** While Claude works, the spinner says things like *Folding space…*, *Walking without rhythm…*, *Facing the gom jabbar…* or *Floating on suspensors…*. The phrase stays the same for the whole turn.
- **End-of-turn lines.** "Baked for 12s" becomes "Crossed the Deep Desert for 12s" or "Recited the Litany for 12s".
- **Factions.** Use every faction's words, or pick one: Fremen, Atreides, Bene Gesserit, Mentat, Harkonnen or the Spacing Guild.
- **Dune tips** (off by default). Turn them on and every other spinner tip becomes a Dune saying, such as *"Plant a thumper: Esc stops the worm mid-turn."*
- **Terminal themes.** *Arrakis Night*, spice orange and sand on dark brown, and *Arrakis Day* for light terminals.
- **Desktop and mobile look.** In the Claude desktop and mobile apps, sessions get a matching sand-and-spice palette in light and dark mode.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install dune-kit --marketplace dvd-rsnw/dune-kit
```

Answer `y` to add the marketplace, press Enter to install for your user, then set the options on the screen that follows.

From a shell:

```sh
claude plugin install dune-kit --marketplace dvd-rsnw/dune-kit
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `dvd-rsnw/dune-kit`, then **Add plugin**.

### Or use the setup script

The script installs the plugin and sets its options in one go:

```sh
curl -fsSL https://raw.githubusercontent.com/dvd-rsnw/dune-kit/main/setup.sh | bash
```

Pass options after `bash -s --`:

```sh
curl -fsSL https://raw.githubusercontent.com/dvd-rsnw/dune-kit/main/setup.sh | bash -s -- --faction fremen --tips
```

| Flag | What it does |
| --- | --- |
| `--faction NAME` | `all` (default), `fremen`, `atreides`, `bene-gesserit`, `mentat`, `harkonnen` or `guild` |
| `--tips` | Turn the Dune tips on |
| `--no-turn-lines` | Keep Claude Code's own end-of-turn line |

Run the script again with other flags to change the options of an installed kit.

### Then pick the theme

Start a new Claude Code session, run `/theme`, and choose **Arrakis Night (Dune)**. Use **Arrakis Day (Dune, light terminals)** if your terminal has a light background. The theme colors Claude Code's own text, borders and highlights; the window background behind them comes from your terminal app.

## Updating

Claude Code doesn't update plugins from third-party marketplaces such as this one on its own: auto-update is off for them by default. To update the kit now, run this in your shell:

```sh
claude plugin update dune-kit@dune-kit
```

Then start a new Claude Code session, or run `/reload-plugins` in one that's open.

To get new versions automatically instead, turn on auto-update for the marketplace: in a Claude Code session, run `/plugin`, go to the **Marketplaces** tab, select **dune-kit**, and turn auto-update on.

## Options

Change these in `/config`, with `claude plugin configure dune-kit@dune-kit`, or by running the setup script again.

| Option | Default | What it does |
| --- | --- | --- |
| Dune faction | `all` | Whose words the spinner and the end-of-turn line use |
| Dune end-of-turn lines | on | Off brings back "Baked for 12s" |
| Dune tips | off | On replaces every other spinner tip with a Dune saying |

A taste of each faction:

| Faction | Spinner | End of turn |
| --- | --- | --- |
| Fremen | Riding Shai-Hulud… | Pounded the thumper for 12s |
| Atreides | Playing the baliset… | Trained with the Swordmaster for 12s |
| Bene Gesserit | Facing the gom jabbar… | Recited the Litany for 12s |
| Mentat | Sipping sapho juice… | Ran the projections for 12s |
| Harkonnen | Floating on suspensors… | Squeezed the spice quotas for 12s |
| Spacing Guild | Folding space… | Steered through the void for 12s |

## Uninstall

```sh
claude plugin uninstall dune-kit@dune-kit
```

Then pick another theme in `/theme`.

## Develop

```sh
claude --plugin-dir .        # run Claude Code with this folder loaded
claude plugin test .         # run the tests
claude plugin validate .     # check the manifest and hooks module
```

The words live in `hooks/lexicon.ts`, the desktop palette in `hooks/look.ts`, and the terminal themes in `themes/`.

## License and credits

MIT, see [LICENSE](LICENSE). `hooks/make-colors.js` and `hooks/make-colors.d.ts` are copied unchanged from Claude Code's plugin-authoring kit, which builds a full desktop palette from a few colors; they are not covered by this repository's license.

This is an unofficial fan project. It is not affiliated with or endorsed by the estate of Frank Herbert or any holder of the rights to *Dune*.
