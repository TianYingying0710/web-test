import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import App from './App';

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('后端返回成功时展示消息', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ message: 'Hello from backend' })
      })
    );

    render(<App />);

    expect(await screen.findByText('成功：Hello from backend')).toBeTruthy();
  });

  it('后端返回非 2xx 时展示错误信息', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({})
      })
    );

    render(<App />);

    expect(await screen.findByText('失败：HTTP 500')).toBeTruthy();
  });
});
