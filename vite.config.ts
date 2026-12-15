import { defineConfig } from 'vite-plus';
import pkg from './package.json';

export default defineConfig({
  fmt: { singleQuote: true },
  lint: { ignorePatterns: ['.output/**'] },
  build: {
    outDir: '.output/chrome-mv3',
    rolldownOptions: { input: 'popup.html' },
  },
  plugins: [
    {
      name: 'extension-manifest',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'manifest.json',
          source: JSON.stringify({
            manifest_version: 3,
            name: pkg.name,
            version: pkg.version,
            description: pkg.description,
            action: { default_title: 'Sub Voice', default_popup: 'popup.html' },
          }),
        });
      },
    },
  ],
});
