# Profile card implementation status

## Committed to `main`

- Node.js ES-module project configuration with exact direct dependency versions.
- `profile/config.json` as the editable profile source.
- `profile/fetch.mjs` for GitHub GraphQL metrics and contribution data, including all owned public repositories through cursor pagination. If `GITHUB_TOKEN` is absent, cached live data is removed so fallback figures cannot be mistaken for fresh live metrics.
- Commit, pull-request and issue metrics use GitHub's contribution collection; these are contribution totals for the returned contribution window, not lifetime totals. Stars are summed across all fetched owned public repositories.
- `profile/render.mjs` for light/dark SVG card generation, portrait pixelation, icon lookup and embedded JetBrains Mono subset.
- README generation now emits actual line breaks rather than literal backslash-n sequences.
- The contribution calendar grid now reserves a separate right-hand column for streak totals and dates, avoiding overlap with the final calendar weeks.
- Project descriptions are wrapped into SVG text lines to keep longer descriptions inside their cards.
- `profile/preview.mjs` for a local preview server.
- The supplied portrait, optimized to WebP and stored at `profile/assets/portrait.webp`.
- Root README wired to the light/dark card paths.
- Daily, manual and profile-source GitHub Actions workflow with `contents: write`; Node syntax checks run before data fetch.
- `.gitignore` excludes `node_modules/` and `profile/data/`.

## Pending verification / generation

- Several hosted workflow runs have failed before any job steps execute. The most recent prior completed failure (`51347063397`) had no runner assigned, no step summaries, and no retrievable job logs. This points to a hosted runner/job-start problem rather than an observed Node or renderer failure; the exact cause is not exposed by GitHub's available run metadata. GitHub reports the job with no runner assigned (runner ID 0 on completed failures), no step summaries, and no retrievable job logs. This points to a hosted runner/job-start problem rather than an observed Node or renderer failure; the exact cause is not exposed by GitHub's available run metadata.
- The latest workflow run (`51349232381`, commit `df1faab`) also completed with failure before any runner was assigned or any step executed. Its job has no step summaries or retrievable logs. Repeated retries have produced the same startup failure.
- The repository still does not contain `package-lock.json` or the new generated `cards/*-light.svg` / `cards/*-dark.svg` files.
- The workflow will create the lockfile during `npm install`, render the 32 cards, validate SVG XML, and commit generated output only when changes exist.
- A local Node.js 22 syntax check passed for the available implementation snapshot. The local renderer could not start because `sharp` and the other pinned dependencies are not installed; npm registry access is unavailable from this environment, so a complete lockfile was not fabricated.
- The 32 locally generated SVG draft files each parsed as valid XML; all 16 README image references resolved to existing local files and both theme variants were present. These are preview drafts, not output from the production Node renderer.

## Remaining profile configuration

Replace the Instagram, LinkedIn and email placeholders in `profile/config.json` and the matching README links before publishing those contact destinations.

## Local commands

```bash
npm install
npm run check
npm run build
npm run preview
```

After the first successful install, retain the generated `package-lock.json` and use `npm ci` for subsequent reproducible installs.

## Exit criteria

1. `package-lock.json` exists and is committed.
2. `npm ci`, `npm run check`, `npm run fetch`, and `npm run render` complete successfully in a clean environment.
3. Exactly 32 generated SVG files exist and all parse as valid XML.
4. Every README image path resolves; light/dark variants are present for all cards.
5. Preview renders at README width in both themes.
6. GitHub Actions completes successfully and commits generated assets only when output changes.
