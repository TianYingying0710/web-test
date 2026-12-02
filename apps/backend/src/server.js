import { createApp } from './app.js';

// 故障演练：让后端启动即崩溃，用于验证部署失败时能否自动回滚（演练结束后删除本段）
console.error('模拟故障：后端启动失败');
process.exit(1);

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';

createApp().listen(port, host, () => {
  console.log(`Backend listening on http://${host}:${port}`);
});
