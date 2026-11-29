import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

/**
 * Đọc dữ liệu "Bé Học Tiếng Việt" từ public/be-hoc-tieng-viet/data/poems.js (nguồn duy nhất).
 * Chỉ dùng lúc build (sitemap...). File đó là script trình duyệt gán window.APP_DATA.
 */
export type BhtvPoem = {
  id: string;
  category: string;
  title: string;
  author?: string;
  image?: string;
  lines: string[];
};

export const BHTV_PATH = '/be-hoc-tieng-viet/';

export function loadBhtvPoems(): BhtvPoem[] {
  const file = path.join(process.cwd(), 'public', 'be-hoc-tieng-viet', 'data', 'poems.js');
  if (!fs.existsSync(file)) return [];
  const sandbox: { window: { APP_DATA?: { poems?: BhtvPoem[] } } } = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: 'poems.js' });
  return sandbox.window.APP_DATA?.poems ?? [];
}
