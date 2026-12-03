import { copyFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function githubPagesPlugin() {
  return {
    name: 'github-pages-spa',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'));
      writeFileSync(resolve(distDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/logistics-studio/' : '/',
  plugins: [react(), tailwindcss(), githubPagesPlugin()],
}));
