# Profile card implementation status

## Committed to `main`

- Node.js ES-module project configuration with exact direct dependency versions.
- `profile/config.json` as the editable profile source.
- `profile/fetch.mjs` for GitHub GraphQL metrics and contribution data.
- `profile/render.mjs` for light/dark SVG card generation, portrait pixelation, icon lookup and embedded JetBrains Mono subset.
- `profile/preview.mjs` for a local preview server.
- The supplied portrait, optimized to WebP and stored at `profile/assets/portrait.webp`.
- Root README wired to the light/dark card paths.
- Daily, manual and profile-source GitHub Actions workflow with `contents: write`.
- `.gitignore` excludes `node_modules/` and `profile/data/`.

## Pending verification / generation

The first hosted workflow runs were created but failed before exposing any job steps or logs. Consequently, I cannot claim dependency installation, rendering, or SVG validation passed. The repository currently does not yet contain `package-lock.json` or the new generated `cards/*-light.svg` / `cards/*-dark.svg` files. The workflow is configured to create the lockfile during `npm install`, render the 32 cards, validate them, and commit generated output, but that hosted execution has not completed successfully.

The local npm registry request timed out in the implementation environment, so a complete lockfile was not fabricated.

## Remaining profile configuration

Replace the Instagram, LinkedIn and email placeholders in `profile/config.json` and the matching README links before publishing those contact destinations.

## Local commands

```bash
npm install
npm run build
npm run preview
```

After the first successful install, retain the generated `package-lock.json` and use `npm ci` for reproducible installs.
