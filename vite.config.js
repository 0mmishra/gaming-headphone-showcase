import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createOpenRouterProxy } from './src/server/openrouterProxy.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const proxyMiddleware = createOpenRouterProxy(env);

  return {
    plugins: [
      react(),
      {
        name: 'openrouter-chat-proxy',
        configureServer(server) {
          server.middlewares.use(proxyMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use(proxyMiddleware);
        },
      },
    ],
  };
});
