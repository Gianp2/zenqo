
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

const DEFAULT_SITE_URL = 'https://zenqo-mocha.vercel.app';

function resolveSiteUrl(): string {
  const explicit = process.env.VITE_SITE_URL?.trim();

  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }

  return DEFAULT_SITE_URL;
}

function seoHtmlTransformPlugin(): Plugin {
  return {
    name: 'zenqo-seo-url-transform',
    transformIndexHtml(html) {
      return html.replace(/%VITE_SITE_URL%/g, resolveSiteUrl());
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      seoHtmlTransformPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/react') ||
              id.includes('node_modules/react-dom')
            ) {
              return 'react-vendor';
            }

            if (
              id.includes('node_modules/motion') ||
              id.includes('node_modules/framer-motion')
            ) {
              return 'motion-vendor';
            }

            if (id.includes('node_modules/lucide-react')) {
              return 'icons-vendor';
            }
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
