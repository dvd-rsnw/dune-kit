# Dune kit for Claude Code

![Illustration of Claude Code in a terminal with the Dune kit and the Arrakis Night theme: the spinner says "Folding space…", "Facing the gom jabbar…" and "Riding Shai-Hulud…", and the turns end with "Folded space for 8s", "Recited the Litany for 14s" and "Crossed the Deep Desert for 5s".](docs/dune-spinner.gif)

*Arrakis for your terminal.* A Claude Code plugin that swaps the spinner's whimsical verbs for Dune ones, gives every turn a Dune closing line, and paints Claude Code in sand and spice.

## What's in it

- **Spinner phrases.** While Claude works, the spinner says things like *Folding space…*, *Walking without rhythm…*, *Facing the gom jabbar…* or *Floating on suspensors…*. The phrase stays the same for the whole turn.
- **End-of-turn lines.** "Baked for 12s" becomes "Crossed the Deep Desert for 12s" or "Recited the Litany for 12s".
- **Factions.** Use every faction's words, or pick one: Fremen, Atreides, Bene Gesserit, Mentat, Harkonnen or the Spacing Guild.
- **Dune tips** (off by default). Turn them on and every other spinner tip becomes a Dune saying, such as *"Plant a thumper: Esc stops the worm mid-turn."*
- **Terminal themes.** *Arrakis Night*, spice orange and sand on dark brown, and *Arrakis Day* for light terminals.
- **Desktop and mobile look.** In the Claude desktop and mobile apps, sessions get a matching sand-and-spice palette in light and dark mode.

## What it runs

The kit is a hooks module (`hooks/register.ts`) and two theme files. The module changes only words that Claude Code draws, namely the spinner phrase, the end-of-turn line and the tips, and sets the sand-and-spice palette when a session starts. It makes no network requests, reads and writes no files, and runs no commands. It doesn't change your prompts, Claude's instructions or its tool calls, and it collects, stores and sends no data. The setup script below runs only `claude plugin` commands, and only when you run it yourself.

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

The script installs the kit from this repository's marketplace, as `dune-kit@dune-kit`. If you added the kit on claude.ai instead, Claude Code already loads it as `dune-kit@synced`: don't run the script as well, or Claude Code loads two copies of the kit.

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

## Troubleshooting

- **The Arrakis themes aren't in `/theme`.** `/theme` lists the themes of installed plugins only. Install the kit as above, start a new session, and look again. A copy loaded with `claude --plugin-dir` runs its hooks, but its themes aren't listed.
- **The spinner still shows Claude Code's own words.** Start a new session after you install or update the kit, and check that `claude plugin list` shows `dune-kit@dune-kit` with `Status: ✔ enabled`. In the desktop app the spinner keeps Claude Code's words on purpose, because there they describe the current step; the Dune phrases show in the terminal and in VS Code.
- **"Baked for 12s" is back.** The Dune end-of-turn lines are off. Turn **Dune end-of-turn lines** on in `/config`.
- **No Dune tips.** They're off by default. Turn **Dune tips** on in `/config`; even then, only every other tip is a Dune one.
- **A toast says the Arrakis look was not set.** The app didn't accept the desktop palette. The words and the terminal themes still work. Open an issue with the toast's text.
- **`claude plugin list` shows both `dune-kit@synced` and `dune-kit@dune-kit`.** You added the kit on claude.ai and from this repository. Keep one: `claude plugin uninstall dune-kit@dune-kit` removes the second copy.
- **Something else.** Start Claude Code with `claude --debug`. When one of the kit's hooks fails, the debug log has a line that starts with `dune-kit:`. Add that line when you open an issue.

## Uninstall

```sh
claude plugin uninstall dune-kit@dune-kit
```

Then pick another theme in `/theme`.

## Support

Questions, bugs and ideas go to [GitHub issues](https://github.com/dvd-rsnw/dune-kit/issues). To report a security problem privately, follow [SECURITY.md](SECURITY.md).

## Develop

```sh
claude --plugin-dir .        # run Claude Code with this folder loaded
claude plugin test .         # run the tests
claude plugin validate .     # check the manifest and hooks module
```

The words live in `hooks/lexicon.ts`, the desktop palette in `hooks/look.ts`, and the terminal themes in `themes/`.

The GIF at the top of this page is drawn, not recorded: `docs/make-spinner-gif.py` renders it with Pillow from the kit's words and the Arrakis Night colors. After you change either, make it again with `python3 docs/make-spinner-gif.py docs/dune-spinner.gif`.

`dune-kit-themes/` is a second, themes-only plugin: the one submitted to Anthropic's plugin directory, which accepts hooks modules and other code only from Verified organizations. Its themes are copies of the ones in `themes/`. After you change a theme, copy it over, and check that the two match:

```sh
diff -r themes dune-kit-themes/themes
claude plugin validate dune-kit-themes --profile directory
```

## License and credits

MIT, see [LICENSE](LICENSE). `hooks/make-colors.js` and `hooks/make-colors.d.ts` are copied unchanged from Claude Code's plugin-authoring kit, which builds a full desktop palette from a few colors; they are not covered by this repository's license.

This is an unofficial fan project. It is not affiliated with or endorsed by the estate of Frank Herbert or any holder of the rights to *Dune*.
