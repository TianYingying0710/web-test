import { useEffect, useState } from 'react';

type LoadState =
  | { status: 'loading' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

// 修改这个版本号可以直观验证“push 后线上页面是否更新”
const RELEASE = 'v1.0.1';

export default function App() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ message?: string }>;
      })
      .then((data) => {
        if (cancelled) return;
        setState({
          status: 'success',
          message: data.message ?? '（后端未返回 message 字段）'
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : '请求失败'
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="card">
      <span className="tag">React + Vite · 前端</span>
      <h1>CI/CD 示例工程</h1>
      <p className="release">本次发布版本：{RELEASE}</p>

      <section className="panel">
        <h2>后端接口 /api/hello</h2>
        {state.status === 'loading' && <p className="state">加载中…</p>}
        {state.status === 'success' && <p className="state success">成功：{state.message}</p>}
        {state.status === 'error' && (
          <>
            <p className="state error">失败：{state.message}</p>
            <p className="hint">页面已正常加载，但后端接口不可达；静态站点没有 Node 服务时属于正常现象。</p>
          </>
        )}
      </section>
    </main>
  );
}
