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
      'process.env.VITE_API_LOGIN_ID': JSON.stringify(env.VITE_API_LOGIN_ID),
      'process.env.VITE_API_TOKEN': JSON.stringify(env.VITE_API_TOKEN),
      'process.env.VITE_API_BASE_URL': JSON.stringify(
        env.VITE_API_BASE_URL ??
          'https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev'
      ),
      'process.env.VITE_BYPASS_API_ON_FAILURE': JSON.stringify(
        env.VITE_BYPASS_API_ON_FAILURE ?? ''
      ),
    },
    server: {
      port: 5173,
      open: true,
      proxy: {
        '/token-dev': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
        },
        '/api': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
          rewrite: path => path.replace(/^\/api/, '/grdev'),
          configure: proxy => {
            proxy.on('proxyReq', proxyReq => {
              proxyReq.removeHeader('origin');
              proxyReq.removeHeader('referer');
            });
          },
        },
        '/grdev': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
          configure: proxy => {
            proxy.on('proxyReq', proxyReq => {
              // Remove Origin/Referer to avoid 403 Invalid CORS from API gateway
              proxyReq.removeHeader('origin');
              proxyReq.removeHeader('referer');
            });
          },
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
    },
  };
});
