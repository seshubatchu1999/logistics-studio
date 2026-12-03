import { copyFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function githubPagesPlugin() {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const outDir = resolve(__dirname, 'docs');
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
      writeFileSync(resolve(outDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/logistics-studio/' : '/',
  build: {
    outDir: 'docs',
  },
  plugins: [react(), tailwindcss(), githubPagesPlugin()],
}));
