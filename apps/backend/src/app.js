import express from 'express';

export const VERSION = process.env.APP_VERSION ?? '1.0.0';

// 只创建应用、不监听端口，方便测试里用随机端口启动
export function createApp() {
  const app = express();

  app.get('/api/hello', (_req, res) => {
    res.json({ message: 'Hello from backend', version: VERSION });
  });

  app.get('/health', (_req, res) => res.status(200).send('ok'));

  app.get('/api/version', (_req, res) => res.send(String(VERSION)));

  return app;
}
