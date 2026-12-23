# Profile card implementation

The profile is generated from `profile/config.json`. The renderer writes 32 SVGs (16 card types in light and dark themes) and rebuilds the root README.

## Runtime

- Node.js 22, ES modules; no application framework.
- `sharp` converts the portrait into a 40×40 contribution-grid portrait.
- `simple-icons` supplies technology and social marks.
- `subset-font` embeds a per-render JetBrains Mono WOFF2 subset in each SVG.
- GitHub Actions refreshes public GitHub data daily, manually, and when profile source/configuration changes.

## Data integrity

When `profile/data/github.json` is absent, numeric cards show a visible `SAMPLE DATA` label. The fetcher exits successfully without a token and does not write fake live data. The workflow uses the built-in `GITHUB_TOKEN`.

## Remaining profile configuration

Replace the Instagram, LinkedIn and email placeholders in `profile/config.json` before publishing those contact cards.

## Verification

The initial repository update adds source/configuration and the portrait. The first GitHub Actions run installs pinned dependencies, creates and commits `package-lock.json`, fetches live data, renders cards, validates SVG XML, and commits generated output. Dependency installation and the first hosted workflow run are not represented as locally passed tests.

## Local commands

```bash
npm install
npm run build
npm run preview
```

The hosted workflow creates the first `package-lock.json` during its first dependency installation and commits it alongside the generated cards. Once that lockfile exists, use `npm ci` for reproducible local installs.
