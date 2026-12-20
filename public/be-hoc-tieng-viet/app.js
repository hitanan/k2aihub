// Bé Học Tiếng Việt — logic app dùng chung cho trang gốc và mọi trang bài (template: scripts/bhtv/template.html)
const SETTINGS = {
  // Các mức tốc độ đọc (tăng dần). id = nút trong template; mức đang chọn = mức gần tốc độ đã lưu nhất
  speeds: [
    { id: 'btnVerySlow', rate: 0.5 },   // học bài mới: từng tiếng một
    { id: 'btnSlow', rate: 0.72 },      // mặc định
    { id: 'btnNormal', rate: 0.95 },
  ],
  defaultSpeedId: 'btnSlow',
  // Nghỉ giữa các dòng khi "Đọc cả bài" (ms); mức rất chậm nghỉ lâu hơn để bé kịp đọc theo
  pauseMs: { line: 280, sentence: 600 },
  verySlowPauseFactor: 2.2,
  preferredRegion: 'all',    // 'all' | 'bac' | 'trung' | 'nam'
  imageFolder: 'images/',
  storageKey: 'beHocTiengViet.v1'
};

const CATEGORIES = window.APP_DATA.categories;
const POEMS = window.APP_DATA.poems;

// "⭐ Lộ trình": chip ảo đứng đầu, gom mọi bài theo cấp độ (level 1–4; thiếu thì coi là 2).
// Giữ đồng bộ với scripts/bhtv/build.mjs (PATH_CAT, levelOf, listFor, authorText).
const PATH_CAT = { id: 'lo-trinh', name: '⭐ Lộ trình' };
const levelOf = p => p.level || 2;
const listFor = cat => cat === PATH_CAT.id
  ? [...POEMS].sort((a, b) => levelOf(a) - levelOf(b))
  : POEMS.filter(p => p.category === cat);
// Tác giả là người -> "Tác giả: X"; đồng dao, ca dao, sưu tầm, SGK… -> ghi nguyên
const NOT_PERSON = /đồng dao|ca dao|câu đố|dân gian|sưu tầm|sgk/i;
const authorText = p => !p.author ? '' : NOT_PERSON.test(p.author) ? p.author : 'Tác giả: ' + p.author;
// Token chỉ gồm dấu (gạch đầu lời thoại, "…") — không phải chữ để chạm/đọc
const PUNCT_ONLY = /^[-–—…“”"'‘’.,!?:;()]+$/;

/* ---------- Lưu trạng thái (bài gần nhất, tốc độ, giọng) ---------- */
const store = {
  load() { try { return JSON.parse(localStorage.getItem(SETTINGS.storageKey)) || {}; } catch (e) { return {}; } },
  save(patch) { try { localStorage.setItem(SETTINGS.storageKey, JSON.stringify({ ...store.load(), ...patch })); } catch (e) {} }
};
const saved = store.load();

// Trang riêng của từng bài (/be-hoc-tieng-viet/<id>/) đặt data-poem trên <html>
const pagePoem = document.documentElement.dataset.poem;
const firstInPath = listFor(PATH_CAT.id)[0];
let activePoemId = POEMS.some(p => p.id === pagePoem) ? pagePoem
  : POEMS.some(p => p.id === saved.poemId) ? saved.poemId : firstInPath.id;
// Chủ đề: lần đầu vào "Lộ trình"; sau đó nhớ chủ đề đã chọn (mở trang bài của chủ đề khác -> theo chủ đề của bài)
let activeCategory = (saved.cat || PATH_CAT.id) === PATH_CAT.id ? PATH_CAT.id
  : (POEMS.find(p => p.id === activePoemId) || firstInPath).category;
const speedRate = id => SETTINGS.speeds.find(s => s.id === id).rate;
let speechSpeed = saved.speed || speedRate(SETTINGS.defaultSpeedId);
const isVerySlow = () => speechSpeed <= SETTINGS.speeds[0].rate;
let selectedVoiceURI = saved.voice || '';
let viVoices = [];
let isPlaying = false;
let currentAbort = null;

const $ = id => document.getElementById(id);
const hasTTS = 'speechSynthesis' in window;
const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Giọng đọc ---------- */
function voiceLabel(v) {
  const n = v.name.toLowerCase();
  let region = '';
  if (/hoaimy|nam ?minh|south|nam/.test(n)) region = ' (Nam)';
  else if (/hue|central|trung/.test(n)) region = ' (Trung)';
  else if (/an\b|lan|north|bac|bắc|google/.test(n)) region = ' (Bắc)';
  return '🇻🇳 ' + v.name.replace(/Microsoft |Google |Online \(Natural\) - /g, '') + region;
}

function initVoices() {
  if (!hasTTS) return;
  viVoices = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith('vi') || /vietnam/i.test(v.name));
  const sel = $('voiceSelect');
  updateVoiceHelpUI();
  if (!viVoices.length) { sel.innerHTML = '<option value="">⚠️ Chưa có giọng Việt</option>'; return; }
  sel.innerHTML = viVoices.map(v => `<option value="${escapeHtml(v.voiceURI)}">${escapeHtml(voiceLabel(v))}</option>`).join('');
  if (!viVoices.some(v => v.voiceURI === selectedVoiceURI)) {
    const pref = SETTINGS.preferredRegion;
    // Ưu tiên giọng Google (Speech Services by Google), rồi tới vùng miền ưa thích
    const m = viVoices.find(v => /natural/i.test(v.name)) ||
              viVoices.find(v => /google/i.test(v.name)) ||
              viVoices.find(v => voiceLabel(v).toLowerCase().includes(pref));
    selectedVoiceURI = (m || viVoices[0]).voiceURI;
  }
  sel.value = selectedVoiceURI;
}

/* ---------- Hướng dẫn cài giọng Việt ---------- */
let voiceWaitDone = false; // chờ trình duyệt nạp xong danh sách giọng rồi mới báo thiếu
function updateVoiceHelpUI() {
  const missing = !hasTTS || (voiceWaitDone && !viVoices.length);
  $('ttsBanner').hidden = !missing;
  $('btnMenu').classList.toggle('warn', missing);
  // Đã có giọng Việt -> chỉ hiện ô chọn giọng; chưa có -> chỉ hiện nút hướng dẫn cài
  $('voiceSelect').hidden = !viVoices.length;
  $('btnVoiceHelp').hidden = viVoices.length > 0;
  $('vmStatus').textContent = !hasTTS
    ? 'Trình duyệt này không hỗ trợ đọc thành tiếng. Hãy dùng Chrome, Edge hoặc Safari.'
    : viVoices.length
      ? '✅ Đã có giọng Việt: ' + viVoices.map(v => v.name).join(', ') + '.'
      : '⚠️ Chưa tìm thấy giọng tiếng Việt. Làm theo hướng dẫn cho thiết bị của bạn:';
}
function openVoiceHelp() {
  const ua = navigator.userAgent;
  const k = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios'
    : /mac/i.test(ua) ? 'mac' : 'win';
  ['android', 'ios', 'win', 'mac'].forEach(id => $('d-' + id).open = id === k);
  updateVoiceHelpUI();
  $('voiceModal').hidden = false;
}
setTimeout(() => { voiceWaitDone = true; updateVoiceHelpUI(); }, 2000);
const getVoice = () => viVoices.find(v => v.voiceURI === selectedVoiceURI) || viVoices[0] || null;

function setSpeed(rate) {
  speechSpeed = rate;
  store.save({ speed: rate });
  const near = SETTINGS.speeds.reduce((a, b) => (Math.abs(b.rate - rate) < Math.abs(a.rate - rate) ? b : a));
  SETTINGS.speeds.forEach(s => $(s.id).classList.toggle('on', s === near));
}

/* ---------- Phát âm & highlight ---------- */
function clearHighlights() {
  document.querySelectorAll('.word-active').forEach(e => e.classList.remove('word-active'));
  document.querySelectorAll('.line-active').forEach(e => e.classList.remove('line-active'));
}

// Tự cuộn để câu/từ đang đọc luôn nằm trong vùng nhìn thấy (bài dài, màn hình nhỏ)
function keepVisible(el) {
  // Mép trên vùng nhìn thấy = đáy header hoặc đáy thanh tên bài + "Đọc cả bài" đang dính (lấy cái thấp hơn)
  const hdr = document.querySelector('header'), head = document.querySelector('.card-head');
  const top = Math.max(hdr ? hdr.getBoundingClientRect().bottom : 0, head ? head.getBoundingClientRect().bottom : 0);
  const r = el.getBoundingClientRect();
  const vh = (window.visualViewport ? window.visualViewport.height : window.innerHeight);
  const bottom = vh - 24;
  const needUp = r.top < top + 8, needDown = r.bottom > bottom;
  if (!needUp && !needDown) return;
  const doc = document.documentElement;
  const atEnd = window.scrollY + doc.clientHeight >= doc.scrollHeight - 2, atStart = window.scrollY <= 1;
  if ((needDown && !needUp && atEnd) || (needUp && !needDown && atStart)) return; // đã hết chỗ cuộn: đừng gọi lại (gây rung ở đáy trang)
  const now = performance.now();
  if (now - lastAutoScroll < 350) return; // đang cuộn mượt: không chồng thêm lệnh cuộn mỗi từ
  lastAutoScroll = now;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
let lastAutoScroll = 0;

function stopSpeech() {
  isPlaying = false;
  if (currentAbort) currentAbort.aborted = true;
  if (hasTTS) speechSynthesis.cancel();
  clearHighlights();
  $('btnPlayAll').hidden = false;
  $('btnStop').hidden = true;
}

function makeUtterance(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'vi-VN';
  const v = getVoice();
  if (v) u.voice = v;
  u.rate = speechSpeed;
  u.pitch = 1.05;
  return u;
}

// Học tốc độ đọc thực tế (ms / đơn vị ký tự) theo từng giọng + tốc độ, lưu lại để lần sau khớp ngay
const calib = {
  data: (() => { try { return JSON.parse(localStorage.getItem('beHocTiengViet.calib2')) || {}; } catch (e) { return {}; } })(),
  get(k) { return this.data[k]; },
  update(k, ms) {
    if (!isFinite(ms) || ms < 20 || ms > 600) return;
    this.data[k] = this.data[k] ? this.data[k] * 0.5 + ms * 0.5 : ms;
    try { localStorage.setItem('beHocTiengViet.calib2',JSON.stringify(this.data)); } catch (e) {}
  }
};

function speakWord(el) {
  stopSpeech();
  el.classList.add('word-active');
  setTimeout(() => { if (!isPlaying) el.classList.remove('word-active'); }, 800);
  const clean = el.dataset.word.replace(/[.,!?;:"'()“”‘’…–-]/g, '').trim();
  if (clean && hasTTS) speechSynthesis.speak(makeUtterance(clean));
}

function speakLine(idx, token) {
  return new Promise(resolve => {
    const row = $('row-' + idx);
    const words = [...document.querySelectorAll('.wl-' + idx)];
    if (!row || !words.length) return resolve();
    clearHighlights();
    row.classList.add('line-active');
    keepVisible(row);

    const text = words.map(w => w.dataset.word).join(' ');
    // Trọng số mỗi từ ~ số ký tự (+1 cho khoảng nghỉ) -> ước lượng thời điểm bắt đầu từng từ
    // Mỗi âm tiết có thời lượng nền (+2) cộng theo độ dài; dấu câu cuối từ kéo dài thêm khoảng ngắt
    const weights = words.map(w => {
      const s = w.dataset.word;
      return s.replace(/[.,!?;:"'()“”‘’…–-]/g, '').length + 2 + (/[.!?…][”’]?$/.test(s) ? 5 : /[,;:]$/.test(s) ? 3 : 0);
    });
    const totalW = weights.reduce((a, b) => a + b, 0);
    const starts = []; weights.reduce((acc, w) => (starts.push(acc), acc + w), 0);

    let current = -1, boundarySeen = false, t0 = 0, tick = null;
    const show = i => {
      if (i === current || !words[i]) return;
      current = i;
      words.forEach(x => x.classList.remove('word-active'));
      words[i].classList.add('word-active');
      keepVisible(words[i]);
    };
    const calibKey = (getVoice() ? getVoice().voiceURI : 'default') + '|' + speechSpeed;
    const msPerW = calib.get(calibKey) || 60 / speechSpeed;

    const stopTick = () => { if (tick) { clearInterval(tick); tick = null; } };
    const done = () => {
      stopTick();
      if (t0 && !token.aborted) calib.update(calibKey, (performance.now() - t0) / totalW);
      setTimeout(() => { if (!token.aborted) clearHighlights(); resolve(); }, 200);
    };
    // Không có tiếng (không hỗ trợ TTS / giọng hỏng): chỉ chạy highlight theo ước lượng để bài vẫn "chạy" tiếp
    const simulate = () => {
      t0 = performance.now();
      tick = setInterval(() => {
        const el = performance.now() - t0;
        if (token.aborted) return;
        let i = 0; while (i + 1 < starts.length && starts[i + 1] * msPerW <= el) i++;
        show(i);
      }, 40);
      setTimeout(done, totalW * msPerW + 150);
    };
    if (!hasTTS) return simulate();

    // Thử giọng đang chọn, rồi tới các giọng Việt khác (Windows/Edge: có giọng cài sẵn nhưng đọc câu dài không ra tiếng)
    const cur = getVoice();
    const voices = [cur, ...viVoices.filter(v => v !== cur)].filter(Boolean).slice(0, 3);
    if (!voices.length) voices.push(null);
    let attempt = 0;
    const expectMs = totalW * msPerW;
    const run = () => {
      if (token.aborted) return done();
      const u = makeUtterance(text);
      if (voices[attempt]) u.voice = voices[attempt];
      liveUtts.add(u); // giữ tham chiếu: Chrome có thể thu gom u trước khi phát xong -> không bao giờ có onend
      let started = false, over = false, wdStart = 0, wdEnd = 0;
      const clear = () => { clearTimeout(wdStart); clearTimeout(wdEnd); liveUtts.delete(u); };
      const finish = () => { if (over) return; over = true; clear(); done(); };
      const fail = () => { // không ra tiếng: đổi giọng khác, hết giọng thì chạy im lặng + báo
        if (over) return; over = true; clear(); u.onend = u.onerror = u.onstart = u.onboundary = null;
        try { speechSynthesis.cancel(); } catch (e) {}
        stopTick();
        if (token.aborted) return done();
        if (attempt + 1 < voices.length) { attempt++; setTimeout(run, 120); }
        else { toast('Giọng đọc này chưa đọc được cả câu. Thử chọn giọng khác ở ⚙️ nhé.'); simulate(); }
      };
      u.onstart = () => {
        started = true; clearTimeout(wdStart);
        if (attempt > 0 && voices[attempt]) { // giọng dự phòng chạy được -> nhớ luôn cho lần sau
          selectedVoiceURI = voices[attempt].voiceURI; store.save({ voice: selectedVoiceURI }); $('voiceSelect').value = selectedVoiceURI;
        }
        t0 = performance.now();
        show(0);
        // Dự phòng khi giọng không phát sự kiện boundary: chạy theo tốc độ đã học được
        tick = setInterval(() => {
          if (token.aborted || boundarySeen) return;
          const el = performance.now() - t0;
          let i = 0; while (i + 1 < starts.length && starts[i + 1] * msPerW <= el) i++;
          show(i);
        }, 40);
        // Có giọng đứng im giữa chừng, không bao giờ báo xong -> cắt để không treo cả bài
        wdEnd = setTimeout(() => { try { speechSynthesis.cancel(); } catch (e) {} finish(); }, expectMs * 3 + 5000);
      };
      u.onboundary = e => {
        if (token.aborted || e.name !== 'word') return;
        boundarySeen = true; // sự kiện thật của giọng đọc -> bám sát, bỏ ước lượng
        const i = text.slice(0, e.charIndex).trim().split(/\s+/).filter(Boolean).length;
        show(i);
      };
      u.onend = finish;
      u.onerror = e => { if (token.aborted || (e && /canceled|interrupted/.test(e.error))) finish(); else if (started) finish(); else fail(); };
      wdStart = setTimeout(() => { if (!started) fail(); }, 4000);
      try { speechSynthesis.resume(); } catch (e) {}
      speechSynthesis.speak(u);
    };
    // Windows/Chromium: speak() ngay sau cancel() có thể bị nuốt -> chờ chút
    setTimeout(run, 80);
  });
}

const liveUtts = new Set();
let toastTimer = 0;
function toast(msg) {
  const t = $('toast'); if (!t) return;
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 6000);
}

async function playLine(idx) {
  stopSpeech();
  const token = currentAbort = { aborted: false };
  isPlaying = true;
  await speakLine(idx, token);
  if (!token.aborted) isPlaying = false;
}

async function playAll() {
  const poem = POEMS.find(p => p.id === activePoemId);
  if (!poem) return;
  stopSpeech();
  const token = currentAbort = { aborted: false };
  isPlaying = true;
  $('btnPlayAll').hidden = true;
  $('btnStop').hidden = false;
  for (let i = 0; i < poem.lines.length; i++) {
    if (token.aborted) break;
    if (!poem.lines[i].trim()) continue;
    await speakLine(i, token);
    const endsSentence = /[.?!…][”’"]?$/.test(poem.lines[i].trim());
    const gap = (endsSentence ? SETTINGS.pauseMs.sentence : SETTINGS.pauseMs.line) * (isVerySlow() ? SETTINGS.verySlowPauseFactor : 1);
    await new Promise(r => setTimeout(r, gap));
  }
  if (!token.aborted) stopSpeech();
}

/* ---------- Render ---------- */
/* ---------- Link cố định cho từng bài: <id>/ (tương đối với thư mục app) ---------- */
const poemTitleText = p => p.title + ' - Thơ cho bé | Bé Học Tiếng Việt';
const poemHref = id => id + '/';
const initialTitle = document.title, initialPath = location.pathname;
function syncUrl() {
  const poem = POEMS.find(p => p.id === activePoemId);
  if (!poem || location.protocol === 'file:') return; // mở file trực tiếp: giữ nguyên URL
  const url = new URL(poemHref(poem.id), document.baseURI).href;
  if (url !== location.href) { try { history.pushState({ poem: poem.id }, '', url); } catch (e) {} }
  document.title = poemTitleText(poem);
}
window.addEventListener('popstate', () => {
  const id = location.pathname.replace(/\/+$/, '').split('/').pop();
  if (POEMS.some(p => p.id === id)) {
    selectPoem(id, false);
    document.title = poemTitleText(POEMS.find(p => p.id === id));
  } else if (location.pathname === initialPath) document.title = initialTitle;
});

function selectCategory(catId) {
  stopSpeech();
  activeCategory = catId;
  const first = listFor(catId)[0];
  if (first) activePoemId = first.id;
  store.save({ poemId: activePoemId, cat: catId });
  render();
  syncUrl();
}
function selectPoem(id, push = true) {
  stopSpeech();
  activePoemId = id;
  // Đang ở "Lộ trình" thì giữ nguyên (mọi bài đều có trong lộ trình)
  if (activeCategory !== PATH_CAT.id) activeCategory = (POEMS.find(p => p.id === id) || {}).category || activeCategory;
  store.save({ poemId: id });
  render();
  if (push) syncUrl();
}

/* ---------- Thanh đi nhanh dưới hàng bài: chấm cấp độ (cho bé) + chữ cái đầu (cho ba mẹ) ----------
   Chỉ hiện khi hàng bài phải cuộn. Bấm = cuộn hàng bài tới bài đầu tiên khớp + nháy sáng; KHÔNG đổi bài. */
const initialOf = p => p.title.trim().charAt(0).toLocaleUpperCase('vi');
function renderJump() {
  const list = listFor(activeCategory);
  const cur = POEMS.find(p => p.id === activePoemId);
  const levels = [...new Set(list.map(levelOf))].sort();
  const letters = [...new Set(list.map(initialOf))].sort((a, b) => a.localeCompare(b, 'vi'));
  const on = ok => (ok ? ' on' : '');
  const count = l => list.filter(p => initialOf(p) === l).length;
  const jb = $('jumpBar');
  jb.dataset.levels = levels.length;
  jb.innerHTML =
    (levels.length > 1
      ? levels.map(l => `<button class="jmp lv lv-${l}${on(cur && levelOf(cur) === l)}" data-jump-level="${l}" aria-label="Tới bài cấp ${l}">${l}</button>`).join('')
        + '<span class="jsep" aria-hidden="true"></span>'
      : '')
    // Chữ cái nằm trong 1 nhóm tự cuộn ngang (CSS .jletters)
    + '<span class="jletters">' + letters.map(c => {
      const n = count(c);
      return `<button class="jmp${on(cur && initialOf(cur) === c)}" data-jump-letter="${escapeHtml(c)}" aria-label="Tới bài bắt đầu bằng chữ ${escapeHtml(c)}${n > 1 ? ` (${n} bài, bấm lại để tới bài kế)` : ''}">${escapeHtml(c)}</button>`;
    }).join('') + '</span>';
  lastJump = { key: '', i: -1 };
  updateJumpVisibility();
}
// Thanh đi nhanh chỉ hiện khi hàng bài phải cuộn. Chấm cấp độ cố định bên trái, chữ cái cuộn ngang trong phần còn lại
// (không ẩn chữ cái nên tablet 8" vẫn dùng được; chỉ đổi hidden khi thật sự khác, tránh đổi bố cục liên tục)
function updateJumpVisibility() {
  const pb = $('poemBar'), jb = $('jumpBar');
  const hide = pb.scrollWidth <= pb.clientWidth + 2;
  if (jb.hidden !== hide) jb.hidden = hide;
}
// Chữ cái: bấm lại cùng chữ -> lần lượt tới các bài khớp (vd C: Con vỏi… → Chín chú… → …). Cấp độ: luôn tới bài đầu của cấp.
let lastJump = { key: '', i: -1 };
function jumpTo(match, key, cycle) {
  const pb = $('poemBar');
  const chips = [...pb.querySelectorAll('.chip.poem')].filter(c => match(POEMS.find(p => p.id === c.dataset.poem)));
  if (!chips.length) return;
  const i = cycle && lastJump.key === key ? (lastJump.i + 1) % chips.length : 0;
  lastJump = { key, i };
  const chip = chips[i];
  pb.scrollTo({ left: pb.scrollLeft + chip.getBoundingClientRect().left - pb.getBoundingClientRect().left - 8, behavior: 'smooth' });
  pb.querySelectorAll('.chip.flash').forEach(c => c.classList.remove('flash')); // chỉ 1 chip nháy
  void chip.offsetWidth; chip.classList.add('flash');
}

let refreshSticky = () => {}; // gán thật ở khối "dính dưới header" bên dưới

function render() {
  $('categoryBar').innerHTML = [PATH_CAT, ...CATEGORIES].map(c =>
    `<button class="chip cat ${c.id === activeCategory ? 'on' : ''}" data-cat="${c.id}">${escapeHtml(c.name)}</button>`).join('');

  $('poemBar').innerHTML = listFor(activeCategory).map(p =>
    `<a class="chip poem lv-${levelOf(p)} ${p.id === activePoemId ? 'on' : ''}" href="${poemHref(p.id)}" data-poem="${p.id}">${escapeHtml(p.title)}</a>`).join('');
  const onChip = document.querySelector('#poemBar .on');
  if (onChip) onChip.scrollIntoView({ block: 'nearest', inline: 'center' });
  renderJump();

  const poem = POEMS.find(p => p.id === activePoemId);
  if (!poem) return;
  $('poemTitle').textContent = poem.title;
  $('poemAuthor').textContent = authorText(poem);

  const img = $('poemImage');
  const want = poem.image ? SETTINGS.imageFolder + poem.image : '';
  if (img.getAttribute('src') !== want) { // ảnh đã render sẵn (trang tĩnh) thì giữ nguyên, khỏi nháy
    $('imageWrapper').hidden = true;
    img.onload = () => { $('imageWrapper').hidden = false; };
    img.onerror = () => { $('imageWrapper').hidden = true; };
    img.alt = poem.title;
    if (want) img.src = want; else img.removeAttribute('src');
  }

  const lines = poem.lines;
  $('lines').innerHTML = lines.map((line, i) => {
    const t = line.trim();
    if (!t) return `<div class="row gap-after" style="padding:0"></div>`;
    const next = lines.slice(i + 1).find(l => l.trim());
    const gap = next !== undefined && (/\.["']?$/.test(t) || !lines[i + 1].trim()) ? ' gap-after' : '';
    // Token chỉ có dấu (gạch đầu lời thoại "-", "…") -> hiện như dấu câu, không bấm/đọc
    const words = t.split(/\s+/).map(w => PUNCT_ONLY.test(w)
      ? `<span class="pw">${escapeHtml(w)}</span>`
      : `<span class="w wl-${i}" data-word="${escapeHtml(w)}">${escapeHtml(w)}</span>`).join('');
    return `<div id="row-${i}" class="row${gap}">
      <button class="spk" data-line="${i}" aria-label="Nghe câu này">🔊</button>
      <div class="words">${words}</div></div>`;
  }).join('');
  refreshSticky();
}

/* ---------- Sự kiện ---------- */
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump-level],[data-jump-letter]');
  if (j) {
    const { jumpLevel, jumpLetter } = j.dataset;
    if (jumpLevel) jumpTo(p => levelOf(p) === +jumpLevel, 'lv' + jumpLevel, false);
    else jumpTo(p => initialOf(p) === jumpLetter, 'ch' + jumpLetter, true);
    return;
  }
  const t = e.target.closest('[data-cat],[data-poem]:not(html),[data-line],.w');
  if (!t) return;
  if (t.dataset.poem) {
    // Ctrl/Cmd/Shift + click: để trình duyệt mở tab mới như link thường
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    selectPoem(t.dataset.poem);
  }
  else if (t.dataset.cat) selectCategory(t.dataset.cat);
  else if (t.dataset.line !== undefined) playLine(+t.dataset.line);
  else if (t.classList.contains('w')) speakWord(t);
});
$('btnPlayAll').onclick = playAll;
$('btnStop').onclick = stopSpeech;
SETTINGS.speeds.forEach(s => { $(s.id).onclick = () => setSpeed(s.rate); });
$('voiceSelect').onchange = e => { selectedVoiceURI = e.target.value; store.save({ voice: selectedVoiceURI }); stopSpeech(); };

/* ---------- Modal hướng dẫn ---------- */
$('btnVoiceHelp').onclick = $('btnBannerHelp').onclick = openVoiceHelp;
$('btnMenu').onclick = () => {
  const p = $('settings'); p.hidden = !p.hidden;
  $('btnMenu').setAttribute('aria-expanded', String(!p.hidden));
};

/* ---------- Chuyển bài kế/trước trong chủ đề đang chọn ---------- */
function stepPoem(dir) {
  const list = listFor(activeCategory);
  const i = list.findIndex(p => p.id === activePoemId) + dir;
  if (i >= 0 && i < list.length) selectPoem(list[i].id);
}
const isSwipe = (dx, dy, ms) => Math.abs(dx) >= 70 && Math.abs(dx) >= Math.abs(dy) * 1.5 && ms <= 800;

/* ---------- Cảm ứng: vuốt trái/phải trên thẻ bài ---------- */
(() => {
  let x0 = 0, y0 = 0, t0 = 0, tracking = false;
  const card = document.querySelector('.card');
  card.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) { tracking = false; return; }
    tracking = true; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
  }, { passive: true });
  card.addEventListener('touchend', e => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    if (isSwipe(t.clientX - x0, t.clientY - y0, Date.now() - t0)) stepPoem(t.clientX < x0 ? 1 : -1);
  }, { passive: true });
})();

/* ---------- Chuột (máy tính): làm được như vuốt trên điện thoại ----------
   - hàng chip: lăn chuột thì cuộn ngang, kéo chuột để trượt
   - thẻ bài: kéo chuột trái/phải để đổi bài; phím ← → cũng đổi bài
   Kéo xong thì bỏ cú click đi kèm (không mở nhầm bài / đọc nhầm chữ). */
(() => {
  let suppressClick = false;
  document.addEventListener('pointerdown', () => { suppressClick = false; }, true);
  document.addEventListener('click', e => {
    if (!suppressClick) return;
    suppressClick = false; e.preventDefault(); e.stopPropagation();
  }, true);
  const isMouse = e => e.pointerType === 'mouse' && e.button === 0;

  document.querySelectorAll('.chips').forEach(bar => {
    bar.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // trackpad cuộn ngang sẵn rồi
      const sc = bar.querySelector('.jletters') || bar; // thanh đi nhanh: chỉ phần chữ cái cuộn
      const max = sc.scrollWidth - sc.clientWidth;
      if (max <= 0 || (e.deltaY < 0 && sc.scrollLeft <= 0) || (e.deltaY > 0 && sc.scrollLeft >= max - 1)) return; // tới mép: để trang cuộn
      e.preventDefault();
      sc.scrollLeft += e.deltaY;
    }, { passive: false });

    let sx = 0, sl = 0, dragging = false;
    bar.addEventListener('dragstart', e => e.preventDefault()); // chip là <a>: chặn kéo-thả link
    bar.addEventListener('pointerdown', e => { if (isMouse(e)) { dragging = true; sx = e.clientX; sl = bar.scrollLeft; } });
    window.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) { suppressClick = true; bar.classList.add('dragging'); }
      bar.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', () => { if (dragging) { dragging = false; bar.classList.remove('dragging'); } });
  });

  const card = document.querySelector('.card');
  let mx = 0, my = 0, mt = 0, down = false;
  card.addEventListener('dragstart', e => e.preventDefault()); // ảnh: chặn kéo-thả
  card.addEventListener('pointerdown', e => { if (isMouse(e)) { down = true; mx = e.clientX; my = e.clientY; mt = Date.now(); } });
  window.addEventListener('pointerup', e => {
    if (!down) return;
    down = false;
    const dx = e.clientX - mx, dy = e.clientY - my;
    if (Math.abs(dx) > 8) suppressClick = true;
    if (isSwipe(dx, dy, Date.now() - mt)) stepPoem(dx < 0 ? 1 : -1);
  });

  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, select, textarea')) return;
    if (!$('voiceModal').hidden || !$('installModal').hidden || !$('lightbox').hidden) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); stepPoem(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepPoem(-1); }
  });
})();
/* ---------- Xem ảnh lớn (bấm ảnh để phóng to; bấm đâu / ✕ / Esc để đóng) ---------- */
(() => {
  const box = $('lightbox'), big = $('lightboxImg'), small = $('poemImage');
  const close = () => { box.hidden = true; big.removeAttribute('src'); document.body.style.overflow = ''; };
  small.addEventListener('click', () => {
    if (!small.getAttribute('src')) return;
    big.src = small.src; big.alt = small.alt;
    box.hidden = false; document.body.style.overflow = 'hidden';
    $('lightboxClose').focus({ preventScroll: true });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
$('btnVoiceClose').onclick = () => { $('voiceModal').hidden = true; };
$('btnTestVoice').onclick = () => {
  if (!hasTTS) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(makeUtterance('Xin chào bé'));
};
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.hidden = true; }));
$('btnInstallClose').onclick = () => { $('installModal').hidden = true; };

/* ---------- Cài ra màn hình chính (PWA) ---------- */
let deferredInstall = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function refreshInstallBtn() { $('btnInstall').hidden = isStandalone() || !(deferredInstall || isIOS); }
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; refreshInstallBtn(); });
window.addEventListener('appinstalled', () => { deferredInstall = null; refreshInstallBtn(); });
$('btnInstall').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    await deferredInstall.userChoice.catch(() => {});
    deferredInstall = null; refreshInstallBtn();
  } else {
    $('imBody').innerHTML = 'Bấm nút <b>Chia sẻ</b> (hình ô vuông có mũi tên ⬆️) ở thanh Safari → chọn <b>Thêm vào MH chính</b> (Add to Home Screen) → <b>Thêm</b>. Bé sẽ mở như một ứng dụng.';
    $('installModal').hidden = false;
  }
};
refreshInstallBtn();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

if (hasTTS) { initVoices(); speechSynthesis.onvoiceschanged = initVoices; } else updateVoiceHelpUI();
setSpeed(speechSpeed);
render();

/* ---------- Tên bài + "Đọc cả bài" dính dưới header khi cuộn (CSS sticky); gọn lại khi đang dính ---------- */
(() => {
  const header = document.querySelector('header'), card = document.querySelector('.card'), head = document.querySelector('.card-head');
  const setHdr = () => document.documentElement.style.setProperty('--hdr', header.offsetHeight + 'px');
  let ticking = false;
  // Khi dính, thanh thu gọn -> BÙ phần chiều cao mất bằng margin-bottom để trang không co lại.
  // (Không bù thì ở cuối trang: co lại → trình duyệt kéo cuộn lên → hết dính → giãn ra → … = rung.)
  const setStuck = stuck => {
    head.classList.remove('stuck');
    head.style.marginBottom = '';
    if (!stuck) return;
    const full = head.getBoundingClientRect().height; // số lẻ: offsetHeight làm tròn -> lệch <1px làm trang co/giãn -> rung ở đáy
    head.classList.add('stuck');
    head.style.marginBottom = Math.max(0, full - head.getBoundingClientRect().height) + 'px';
  };
  const check = (force) => {
    ticking = false;
    const h = header.getBoundingClientRect().bottom;
    const was = head.classList.contains('stuck');
    // Trễ 6px giữa "bắt đầu dính" và "thôi dính": đứng đúng ngưỡng (đáy trang) không bị bật/tắt liên tục
    const top = card.getBoundingClientRect().top;
    const stuck = was ? top < h + 6 : top < h - 1 && head.getBoundingClientRect().top <= h + 1;
    if (force === true || stuck !== was) setStuck(stuck);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } };
  refreshSticky = () => check(true); // đổi bài (tên dài/ngắn) -> đo lại phần bù
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { setHdr(); onScroll(); }).observe(header);
    new ResizeObserver(updateJumpVisibility).observe($('poemBar')); // xoay màn hình, font tải xong…
  }
  setHdr();
  window.addEventListener('scroll', onScroll, { passive: true });
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    setHdr(); updateJumpVisibility();
    // Chỉ đổi chiều cao (thanh địa chỉ Chrome Android ẩn/hiện khi cuộn): đừng đo lại cả thanh dính -> hết rung
    if (window.innerWidth !== lastW) { lastW = window.innerWidth; check(true); } else onScroll();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateJumpVisibility);
})();
