# Deploy the current Webent website

## Why the logged build failed

Vite loaded `/opt/buildhome/repo/index.html`, which references `/src/main.tsx`, but it could not resolve that file in the build checkout. The complete source package contains this file. A missing upload, wrong directory nesting, incorrect filename case or incorrect build root can cause this error. The supplied log does not prove which of these happened remotely.

Do not add `/src/main.tsx` to Rollup externals. It is the application entry point and must be built.

## Option 1 — Git-connected build (source ZIP)

Extract `webent-deploy-source.zip` locally. Its files are at the ZIP root, not inside an extra webent folder. Upload/commit the entire contents together. GitHub cannot build source files stored only inside an uploaded ZIP: extract first.

The repository's build root must contain:

```
index.html
package.json
package-lock.json
vite.config.ts
tsconfig.json
wrangler.toml
src/
  main.tsx
  App.tsx
  pages/
  styles/
  ...
shared/
  business.json
public/
  brand/
  fonts/
cloudflare/
  worker.mjs
```

Keep all the other supplied source folders too. Preserve filename capitalization exactly (`src/main.tsx`, not `src/Main.tsx` or `Src/main.tsx`). Do not upload only index.html and package.json or flatten src's subfolders.

### Cloudflare Workers Builds

- Root directory: repository root (leave the default). If the whole project is intentionally under a subfolder, set the root to that folder instead.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Use the supplied `wrangler.toml` and `cloudflare/worker.mjs` together. Assets come from `dist` after building.
- The configured Worker name is `webent`; if your connected Worker has a different name, update the name in wrangler.toml to match that project.

### Cloudflare Pages — Git integration

- Root directory: the directory containing both index.html and src/.
- Build command: `npm run build`
- Build output directory: `dist`
- No Worker deploy command is needed for a Pages build.

The homepage's plan and contact links use WhatsApp and need no backend. Static Pages hosting does not run the Express/SQLite admin or contact API. The included Cloudflare Worker implements the legacy email-contact endpoint separately and needs WEB3FORMS_ACCESS_KEY if you use that endpoint. Do not expose credentials in browser code or the repository.

## Option 2 — upload the prebuilt static website

`webent-ready-to-upload.zip` contains the production build, with index.html at its root and compiled assets alongside it. It has no npm build step and no /src/main.tsx import.

Use this ZIP for a Cloudflare Pages Direct Upload project, not as a replacement source repository for a Git build. Follow the Pages upload workflow and upload the ZIP, or its extracted contents. For another static host, upload the extracted contents into the public document root.

This deploys the website UI and its WhatsApp links only. It does not provide the Express/SQLite admin backend. Do not set `npm run build` against the static-only package.

## Verification and warnings

Run these from the source project root:

```
node -e "require('node:fs').accessSync('src/main.tsx'); console.log('Entry exists')"
npm ci
npm run typecheck
npm run build
```

The Vite CJS deprecation and npm audit advisories are separate from the missing-entry build failure. Existing dependency advisories have not been remediated in this packaging correction; review them separately rather than running `npm audit fix --force` blindly.
