PR: Update gallery captions and descriptions

Summary:

- Added human-readable `caption` and `description` fields to each entry in `galleryImages` in `src/lib/siteData.ts`.
- Kept existing `captionKey` and `descKey` fields for i18n compatibility.
- This change uses the local images already imported from `src/asset` and provides short textual captions and descriptions derived from filenames.

Files changed:

- src/lib/siteData.ts

How to create a branch, commit and open a PR locally:

```bash
git checkout -b fix/gallery-captions
git add src/lib/siteData.ts
git commit -m "gallery: add captions and descriptions for local assets"
git push -u origin fix/gallery-captions
# then open a PR on your remote (GitHub) using the web UI or gh cli:
# gh pr create --fill
```

Verification:

- Run the dev server and visit `/gallery`:

```bash
npm install
npm run dev
```

- Inspect the gallery entries, verify images, captions, and descriptions display as intended.

Notes:

- I preserved `captionKey`/`descKey` in case your app uses localization; the new `caption`/`description` fields are intended for immediate readable captions.
- If you prefer captions to be localized, I can instead update the translations files and wire `captionKey` to translated strings.
