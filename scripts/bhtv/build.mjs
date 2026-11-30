#!/usr/bin/env node
/**
 * Sinh trang tĩnh + SEO cho "Bé Học Tiếng Việt" (public/be-hoc-tieng-viet/).
 *
 *   npm run bhtv:pages      (npm run dev / build tự chạy trước; CI chạy trong deploy.yml)
 *
 * Nguồn (commit):  scripts/bhtv/template.html, public/be-hoc-tieng-viet/{app.css, app.js, data/poems.js}
 * Đầu ra (KHÔNG commit, đã .gitignore):
 *  - public/be-hoc-tieng-viet/index.html       trang gốc
 *  - public/be-hoc-tieng-viet/<id>/index.html  trang riêng từng bài -> /be-hoc-tieng-viet/<id>/
 *
 * Mỗi trang có SEO riêng (title, description, canonical, Open Graph, JSON-LD) và render sẵn
 * tên bài, ảnh, câu thơ, chip bài (link thật) để Google đọc được khi không chạy JS.
 * CSS/JS dùng chung (app.css, app.js) nên mỗi trang chỉ vài KB. Không cần thư viện ngoài.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEMPLATE = path.join(ROOT, 'scripts', 'bhtv', 'template.html');
const APP_DIR = path.join(ROOT, 'public', 'be-hoc-tieng-viet');
const SITE = (process.env.NEXT_PUBLIC_BASE_URL || 'https://k2aihub.com').replace(/\/+$/, '');
const APP_URL = `${SITE}/be-hoc-tieng-viet/`;
const APP_NAME = 'Bé Học Tiếng Việt';
const GEN_MARK = '<meta name="generator" content="bhtv-pages" />';
const RESERVED = new Set(['data', 'images', 'icons']);
const FOLK = /đồng dao|ca dao|câu đố|dân gian/i;
// Giữ đồng bộ với app.js
const PATH_CAT = { id: 'lo-trinh', name: '⭐ Lộ trình' };
const NOT_PERSON = /đồng dao|ca dao|câu đố|dân gian|sưu tầm|sgk/i;
const levelOf = (p) => p.level || 2;
const listFor = (data, cat) =>
  cat === PATH_CAT.id
    ? [...data.poems].sort((a, b) => levelOf(a) - levelOf(b))
    : data.poems.filter((p) => p.category === cat);
const authorText = (p) => (!p.author ? '' : NOT_PERSON.test(p.author) ? p.author : `Tác giả: ${p.author}`);
const PUNCT_ONLY = /^[-–—…“”"'‘’.,!?:;()]+$/; // gạch đầu lời thoại, "…": hiện như dấu câu, không bấm/đọc

// Tên ảnh = tên bài viết không dấu, nối "-" (vd "Ông sảo ông sao" -> ong-sao-ong-sao.jpg)
const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/* ---------- Dữ liệu ---------- */
function loadData() {
  const code = fs.readFileSync(path.join(APP_DIR, 'data', 'poems.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: 'poems.js' });
  const data = sandbox.window.APP_DATA;
  if (!data || !Array.isArray(data.poems) || !Array.isArray(data.categories)) {
    throw new Error('poems.js phải gán window.APP_DATA = { categories: [...], poems: [...] }');
  }
  const catIds = new Set(data.categories.map((c) => c.id));
  if (catIds.has(PATH_CAT.id)) throw new Error(`"${PATH_CAT.id}" là chủ đề ảo do app tạo, không khai báo trong categories`);
  const seen = new Set();
  const images = new Map();
  for (const p of data.poems) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) throw new Error(`id không hợp lệ (chỉ a-z, 0-9, "-"): "${p.id}"`);
    if (RESERVED.has(p.id)) throw new Error(`id "${p.id}" trùng tên thư mục hệ thống`);
    if (seen.has(p.id)) throw new Error(`id bị trùng: "${p.id}"`);
    if (!catIds.has(p.category)) throw new Error(`Bài "${p.id}": category "${p.category}" không có trong categories`);
    if (p.level !== undefined && ![1, 2, 3, 4].includes(p.level)) throw new Error(`Bài "${p.id}": level phải là 1, 2, 3 hoặc 4`);
    const ext = (String(p.image || '').match(IMAGE_EXT) || ['.jpg'])[0].toLowerCase();
    const wantImage = slugify(p.title) + ext;
    if (p.image !== wantImage) {
      throw new Error(`Bài "${p.id}": image phải là "${wantImage}" (tên bài không dấu), đang là "${p.image ?? ''}"`);
    }
    if (images.has(wantImage)) throw new Error(`Bài "${p.id}": tên ảnh "${wantImage}" trùng với bài "${images.get(wantImage)}"`);
    images.set(wantImage, p.id);
    seen.add(p.id);
  }
  return data;
}

/* ---------- Tiện ích ---------- */
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const hasImage = (p) => Boolean(p.image) && fs.existsSync(path.join(APP_DIR, 'images', p.image));
const poemUrl = (p) => `${APP_URL}${p.id}/`;
const isFolk = (p) => FOLK.test(p.author || '');
const isPerson = (p) => Boolean(p.author) && !NOT_PERSON.test(p.author);

function clip(text, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '') + '…';
}

function fill(html, name, content) {
  const key = `{{${name}}}`;
  const parts = html.split(key);
  if (parts.length !== 2) throw new Error(`template.html phải có đúng 1 chỗ ${key} (đang có ${parts.length - 1})`);
  return parts.join(content);
}

/* ---------- Phần thân (giống hệt markup JS render, để không bị nháy) ---------- */
function renderCats(data, activeCat) {
  return [PATH_CAT, ...data.categories]
    .map((c) => `<button class="chip cat ${c.id === activeCat ? 'on' : ''}" data-cat="${esc(c.id)}">${esc(c.name)}</button>`)
    .join('');
}

function renderPoemChips(data, active, activeCat) {
  return listFor(data, activeCat)
    .map(
      (p) =>
        `<a class="chip poem lv-${levelOf(p)} ${p.id === active.id ? 'on' : ''}" href="${p.id}/" data-poem="${esc(p.id)}">${esc(p.title)}</a>`,
    )
    .join('');
}

function renderImage(p) {
  if (!hasImage(p)) {
    return `<div id="imageWrapper" hidden>
        <img id="poemImage" alt="" />
      </div>`;
  }
  return `<div id="imageWrapper">
        <img id="poemImage" src="images/${esc(p.image)}" alt="${esc(p.title)}" />
      </div>`;
}

function renderLines(p) {
  const lines = p.lines;
  return lines
    .map((line, i) => {
      const t = line.trim();
      if (!t) return `<div class="row gap-after" style="padding:0"></div>`;
      const next = lines.slice(i + 1).find((l) => l.trim());
      const gap = next !== undefined && (/[.?!…][”’"]?$/.test(t) || !lines[i + 1].trim()) ? ' gap-after' : '';
      const words = t
        .split(/\s+/)
        .map((w) =>
          PUNCT_ONLY.test(w)
            ? `<span class="pw">${esc(w)}</span>`
            : `<span class="w wl-${i}" data-word="${esc(w)}">${esc(w)}</span>`,
        )
        .join('');
      return `<div id="row-${i}" class="row${gap}">
          <button class="spk" data-line="${i}" aria-label="Nghe câu này">🔊</button>
          <div class="words">${words}</div></div>`;
    })
    .join('');
}

/* ---------- SEO ---------- */
const publisher = { '@type': 'Organization', name: 'K2AI Hub', url: `${SITE}/` };
const audience = { '@type': 'PeopleAudience', suggestedMinAge: 5, suggestedMaxAge: 7 };
const appRef = { '@type': 'WebApplication', name: APP_NAME, url: APP_URL };

function seoTags({ title, description, url, image, type, base, graph }) {
  return [
    base ? `<base href="${base}" />` : '',
    GEN_MARK,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="K2AI Hub" />`,
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="${image.includes('/images/') ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    jsonLd({ '@context': 'https://schema.org', '@graph': graph }),
  ]
    .filter(Boolean)
    .join('\n  ');
}

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}

function rootSeo(data) {
  const description =
    'Ứng dụng miễn phí giúp bé 5–6 tuổi học đọc tiếng Việt qua thơ ngắn có hình. Chạm từng chữ để nghe đọc. Học cùng ba mẹ mỗi ngày 5–10 phút.';
  return seoTags({
    title: `${APP_NAME} – Thơ cho bé học đọc tiếng Việt | K2AI Hub`,
    description,
    url: APP_URL,
    image: `${APP_URL}icons/icon-512.png`,
    type: 'website',
    // Chốt gốc đường dẫn tương đối lúc tải trang: sau pushState sang <id>/ ảnh, link, URL kế tiếp vẫn đúng
    base: './',
    graph: [
      {
        '@type': 'WebApplication',
        name: APP_NAME,
        url: APP_URL,
        description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        inLanguage: 'vi',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        audience,
        publisher,
      },
      {
        '@type': 'ItemList',
        name: `Bài thơ trong ${APP_NAME}`,
        itemListElement: listFor(data, PATH_CAT.id).map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: poemUrl(p),
          name: p.title,
        })),
      },
      breadcrumb([
        ['K2AI Hub', `${SITE}/`],
        [APP_NAME, APP_URL],
      ]),
    ],
  });
}

function poemSeo(p) {
  const text = p.lines.map((l) => l.trim()).filter(Boolean);
  const by = p.author ? ` (${p.author})` : '';
  const description = clip(
    `Bài thơ “${p.title}”${by} cho bé học đọc tiếng Việt: “${text.slice(0, 2).join(' / ')}…” Chạm từng chữ để nghe đọc.`,
  );
  const image = hasImage(p) ? `${APP_URL}images/${p.image}` : `${APP_URL}icons/icon-512.png`;
  const work = {
    '@type': 'CreativeWork',
    name: p.title,
    url: poemUrl(p),
    genre: isFolk(p) ? 'Đồng dao, thơ thiếu nhi' : 'Thơ thiếu nhi',
    inLanguage: 'vi',
    text: text.join('\n'),
    image,
    learningResourceType: 'Bài thơ',
    educationalLevel: `Cấp ${levelOf(p)} (1 dễ nhất – 4 khó nhất)`,
    educationalUse: 'Học đọc tiếng Việt',
    isAccessibleForFree: true,
    audience,
    isPartOf: appRef,
    publisher,
  };
  if (isPerson(p)) work.author = { '@type': 'Person', name: p.author };
  return seoTags({
    title: `${p.title} – Thơ cho bé | ${APP_NAME}`,
    description,
    url: poemUrl(p),
    image,
    type: 'article',
    base: '../',
    graph: [
      work,
      breadcrumb([
        ['K2AI Hub', `${SITE}/`],
        [APP_NAME, APP_URL],
        [p.title, poemUrl(p)],
      ]),
    ],
  });
}

/* ---------- Ghép trang ---------- */
function buildPage(template, data, poem, { seo, isPoemPage }) {
  // Bỏ comment hướng dẫn đầu template khỏi trang xuất ra
  let html = template.replace(/<!--\s*TEMPLATE[\s\S]*?-->\n/, '');
  html = fill(html, 'htmlAttrs', isPoemPage ? ` data-poem="${esc(poem.id)}"` : '');
  html = fill(html, 'seo', seo);
  // Render sẵn với chủ đề "⭐ Lộ trình" (giống lần đầu mở app): chip bài = mọi bài, link nội bộ đầy đủ
  html = fill(html, 'cats', renderCats(data, PATH_CAT.id));
  html = fill(html, 'poems', renderPoemChips(data, poem, PATH_CAT.id));
  html = fill(html, 'title', esc(poem.title));
  html = fill(html, 'author', esc(authorText(poem)));
  html = fill(html, 'image', renderImage(poem));
  html = fill(html, 'lines', renderLines(poem));
  const left = html.match(/\{\{\w+\}\}/);
  if (left) throw new Error(`template.html còn chỗ chưa điền: ${left[0]}`);
  return html;
}

function main() {
  const data = loadData();
  const indexPath = path.join(APP_DIR, 'index.html');
  // Chuẩn hoá xuống dòng (Windows checkout có thể là CRLF) để trang xuất ra luôn là LF
  const template = fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n');

  // Trang gốc: render sẵn bài đầu tiên của lộ trình (giống mặc định của app khi chưa lưu bài nào)
  const first = listFor(data, PATH_CAT.id)[0];
  fs.writeFileSync(indexPath, buildPage(template, data, first, { seo: rootSeo(data), isPoemPage: false }));

  for (const p of data.poems) {
    const dir = path.join(APP_DIR, p.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildPage(template, data, p, { seo: poemSeo(p), isPoemPage: true }));
  }

  // Dọn trang của bài đã xoá (chỉ thư mục có dấu GEN_MARK do script này tạo)
  const ids = new Set(data.poems.map((p) => p.id));
  const removed = [];
  for (const entry of fs.readdirSync(APP_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || RESERVED.has(entry.name) || ids.has(entry.name)) continue;
    const file = path.join(APP_DIR, entry.name, 'index.html');
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8').includes(GEN_MARK)) {
      fs.rmSync(path.join(APP_DIR, entry.name), { recursive: true });
      removed.push(entry.name);
    }
  }

  const noImage = data.poems.filter((p) => !hasImage(p));
  console.log(`✔ ${APP_NAME}: trang gốc + ${data.poems.length} trang bài thơ (${APP_URL}<id>/)`);
  if (removed.length) console.log(`  Đã xoá trang cũ: ${removed.join(', ')}`);
  if (noImage.length) {
    console.log(`  ⚠ Thiếu ${noImage.length} ảnh — đặt file vào public/be-hoc-tieng-viet/images/ với đúng tên:`);
    for (const p of noImage) console.log(`     ${p.image}   (${p.title})`);
  }
}

main();
