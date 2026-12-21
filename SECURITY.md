# Security policy

## Supported versions

Only the latest version of the Dune kit, the one on the `main` branch, gets security fixes. Update with `claude plugin update dune-kit@dune-kit` to get it.

## Report a vulnerability

Please don't open a public issue for a security problem. Report it privately through GitHub instead:

1. Open the repository's [Security tab](https://github.com/dvd-rsnw/dune-kit/security).
2. Select **Report a vulnerability**.
3. Describe the problem, the version you found it in, and the steps to reproduce it.

If the **Report a vulnerability** button isn't there, [open an issue](https://github.com/dvd-rsnw/dune-kit/issues/new) that asks for a private way to send a report, and leave the details out of it.

A confirmed problem is fixed in a new version, and the report is credited unless you ask otherwise.

## What the kit can reach

The kit is a hooks module, two terminal themes and a setup script. The hooks module changes words Claude Code draws (the spinner phrase, the end-of-turn line and, if you turn them on, tips) and sets a colour palette when a session starts. It makes no network requests, reads and writes no files, runs no commands, and collects, stores and sends no data. `setup.sh` runs only `claude plugin` commands, and only when you run it yourself.

To check what the hooks module does without running it, run `claude plugin validate .` in a clone of this repository. Its `hooks:` and `calls:` lines list every event the module handles and everything it asks Claude Code to do.
