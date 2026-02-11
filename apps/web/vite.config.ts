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
      'process.env.VITE_ENV_USERNAME': JSON.stringify(env.VITE_ENV_USERNAME),
      'process.env.VITE_ENV_PASSWORD': JSON.stringify(env.VITE_ENV_PASSWORD),
    },
    server: {
      port: 5173,
      open: true,
      proxy: {
        '/api': {
          target: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com',
          changeOrigin: true,
          secure: true,
          rewrite: path => path.replace(/^\/api/, '/grdev/BFF'),
        },
        '/token': {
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
