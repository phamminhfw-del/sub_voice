# Sub Voice

A Chrome Manifest V3 extension built with Vite+, React, and TypeScript. The popup is intentionally blank.

Use Node.js 22.18+ on the 22.x line, 24.11+ on the 24.x line, or 26+. No global Vite+ install is needed.

```sh
npm ci
npm run build
```

The build formats source files in place with Oxfmt, runs Oxlint, then bundles the extension. In `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select `.output/chrome-mv3/`.

- `npm run dev` watches and rebuilds the unpacked extension. Reload it in Chrome after edits.
- `npm run format` and `npm run lint` run the formatter and linter independently.
- `npm run typecheck` checks TypeScript without emitting files.
- `npm run zip` builds and packages the extension into `.output/sub-voice-<version>-chrome.zip`.
- `npm run link -- ../my-package` links a local npm package through Vite+. This is separate from loading the extension in Chrome.
