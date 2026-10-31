import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { app, initBackend } from './backend/server.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function bootstrap() {
  try {
    // 1. Initialize MongoDB and seed initial collections
    await initBackend();

    // 2. Attach Vite middleware or serve production build
    if (!isProduction) {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: {
          middlewareMode: true,
          hmr: process.env.DISABLE_HMR !== 'true',
        },
        appType: 'spa',
      });

      app.use(vite.middlewares);
      console.log('[LUMIÈRE Fullstack] Vite development middleware mounted.');
    } else {
      const express = (await import('express')).default;
      const distPath = path.resolve(__dirname, 'dist');
      app.use(express.static(distPath));

      app.get('*', (req, res, next) => {
        if (req.url.startsWith('/api')) {
          return next();
        }
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
      console.log('[LUMIÈRE Fullstack] Serving production build from dist.');
    }

    // 3. Listen on port 3000
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[LUMIÈRE Fullstack] Running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[LUMIÈRE Fullstack] Failed to start server:', err);
    process.exit(1);
  }
}

bootstrap();
