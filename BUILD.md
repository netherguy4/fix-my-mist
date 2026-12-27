# Build instructions

Requirements: Linux or macOS, Node.js 20 or newer (built with v26.11.1), the `zip` command. There are no npm dependencies.

1. Unpack the source archive and open its folder in a terminal.
2. Run `node build.mjs`.

The Firefox extension is written to `dist/firefox` and packed as `dist/fix-my-mist-firefox.zip`.

`build.mjs` copies `extension/` unchanged except for `icon.svg`, which is left out. It adds the Firefox settings to `manifest.json` and writes `fixes.js`: the list of feature titles taken from `extension/fix-my-mist.js`.
