#!/usr/bin/env bash
# Dune kit for Claude Code: installs the plugin and sets its options.
#
#   ./setup.sh [--faction NAME] [--tips] [--no-turn-lines]
#
# or, without cloning:
#
#   curl -fsSL https://raw.githubusercontent.com/dvd-rsnw/dune-kit/main/setup.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/dvd-rsnw/dune-kit/main/setup.sh | bash -s -- --faction fremen
#
# Run it again with other flags to change the options of an installed kit.
set -euo pipefail

SOURCE="${DUNE_KIT_SOURCE:-dvd-rsnw/dune-kit}"
PLUGIN="dune-kit"
MARKETPLACE="dune-kit"
FACTIONS="all fremen atreides bene-gesserit mentat harkonnen guild"

faction="all"
tips="false"
turn_lines="true"

usage() {
  cat <<EOF
Usage: setup.sh [--faction NAME] [--tips] [--no-turn-lines]

  --faction NAME     Whose words the spinner and end-of-turn line use.
                     One of: $FACTIONS (default: all)
  --tips             Show a Dune saying in place of every other spinner tip.
  --no-turn-lines    Keep Claude Code's own end-of-turn line ("Baked for 12s").
  -h, --help         Show this help.
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --faction)
      [ $# -ge 2 ] || { echo "error: --faction needs a name" >&2; exit 2; }
      faction="$2"
      shift 2
      ;;
    --faction=*) faction="${1#*=}"; shift ;;
    --tips) tips="true"; shift ;;
    --no-turn-lines) turn_lines="false"; shift ;;
    -h | --help) usage; exit 0 ;;
    *) echo "error: unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

case " $FACTIONS " in
  *" $faction "*) ;;
  *) echo "error: --faction must be one of: $FACTIONS" >&2; exit 2 ;;
esac

if ! command -v claude >/dev/null 2>&1; then
  echo "error: the claude command isn't on your PATH. Install Claude Code first: https://code.claude.com/docs" >&2
  exit 1
fi

installed=false
if claude plugin list 2>/dev/null | grep -q "$PLUGIN@$MARKETPLACE"; then
  installed=true
fi

if [ "$installed" = false ]; then
  echo "Installing $PLUGIN from $SOURCE ..."
  claude plugin install "$PLUGIN" --marketplace "$SOURCE" --scope user \
    --config "faction=$faction" \
    --config "turnLines=$turn_lines" \
    --config "tips=$tips"
else
  echo "$PLUGIN is already installed; updating its options ..."
  printf '{"faction":"%s","turnLines":"%s","tips":"%s"}' "$faction" "$turn_lines" "$tips" |
    claude plugin configure "$PLUGIN@$MARKETPLACE" --values-stdin
fi

cat <<EOF

The spice is flowing.
  Faction:            $faction
  End-of-turn lines:  $turn_lines
  Dune tips:          $tips

Next, in Claude Code:
  1. Start a new session (or run /reload-plugins in one that's open).
  2. Run /theme and pick "Arrakis Night (Dune)", or "Arrakis Day (Dune, light terminals)".

Change the options later with /config, or by running this script again.
EOF
