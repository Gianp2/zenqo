import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const DEFAULT_SITE_URL =
  'https://ais-pre-hpghlzpbatrvncdi5n4whk-232173107746.us-east5.run.app';

function resolveSiteUrl(isBuild: boolean): string {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    const clean = appUrl.replace(/\/+$/, '');
    return isBuild ? clean.replace('https://ais-dev-', 'https://ais-pre-') : clean;
  }

  return DEFAULT_SITE_URL;
}

function seoHtmlTransformPlugin(isBuild: boolean): Plugin {
  return {
    name: 'zenqo-seo-url-transform',
    transformIndexHtml(html) {
      return html.replace(/%VITE_SITE_URL%/g, resolveSiteUrl(isBuild));
    },
  };
}

export default defineConfig(({command}) => {
  const isBuild = command === 'build';
  return {
    plugins: [react(), tailwindcss(), seoHtmlTransformPlugin(isBuild)],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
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
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
