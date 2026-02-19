import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
        // Workspace package aliases
        '@glen-raven/shared': resolve(__dirname, '../../packages/shared/src'),
        '@glen-raven/ui': resolve(__dirname, '../../packages/ui/src'),
      },
    },
    define: {
      'process.env.VITE_ENV_TOKEN_URL': JSON.stringify(env.VITE_ENV_TOKEN_URL),
      'process.env.VITE_ENV_CLIENT_ID': JSON.stringify(env.VITE_ENV_CLIENT_ID),
      'process.env.VITE_ENV_CLIENT_SECRET': JSON.stringify(
        env.VITE_ENV_CLIENT_SECRET
      ),
      // Use /api in dev so requests go through Vite proxy (avoids CORS)
      'process.env.VITE_API_BASE_URL': JSON.stringify(env.VITE_API_BASE_URL),
    },
    server: {
      port: 5173,
      open: true,
      proxy: {
        '/api': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
          rewrite: path => path.replace(/^\/api/, '/grdev'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              // Backend returns 403 "Invalid CORS request" when Origin is sent (e.g. from browser).
              // Postman works because it doesn't send Origin. Strip it so the proxied request is accepted.
              proxyReq.removeHeader('origin');
              proxyReq.removeHeader('Origin');
            });
          },
        },
        '/token-dev': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
    },
  };
});
