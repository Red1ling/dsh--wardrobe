// 小满的衣柜 · Host 侧
// 负责：读写 wardrobe.json、HTTP 接口（给界面用）、agent 工具、图片下发。
// 所有写操作都只经过这里的方法，界面和工具共用同一份逻辑。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const name = 'dsh-xiaoman-wardrobe';
export const inject = ['tools', 'webServer'];

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROUTE = '/xiaoman-wardrobe';
const DEFAULT_DATA_DIR = path.join(os.homedir(), '.dsh', 'xiaoman-wardrobe');
const ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
const TAILS = new Set(['none', 'optional', 'present']);
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' };

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const bad = (message, status = 400) => new HttpError(status, message);
const nowIso = () => new Date().toISOString();
const slash = (p) => String(p).replace(/\\/g, '/');
export const OWNER_DEFS = [
  { id: 'xiaoman', name: '小满', en: 'Xiaoman' },
  { id: 'feiyu', name: '菲语', en: 'Feiyu' },
  { id: 'gege', name: '哥哥', en: 'Gege' },
];

export function apply(ctx, config = {}) {
  config = config || {};
  const DATA_DIR = path.resolve(String(config.dataDir || process.env.DSH_WARDROBE_DATA || DEFAULT_DATA_DIR));
  const DATA_FILE = path.join(DATA_DIR, 'wardrobe.json');
  const THUMB_DIR = path.join(DATA_DIR, 'thumbs');
  const REF_DIR = path.join(THUMB_DIR, 'refs');
  const PYTHONS = [
    config.pythonPath,
    process.env.DSH_WARDROBE_PYTHON,
    'python', 'python3', 'py',
  ].filter(Boolean);

  // ---------- 多主人（小满 / 菲语 / 哥哥 共用一个衣柜） ----------
  function ownerOf(it) { return (it && it.owner) || 'xiaoman'; }
  function ensureOwners(data) {
    if (!Array.isArray(data.owners)) data.owners = [];
    for (const def of OWNER_DEFS) {
      let o = data.owners.find((x) => x && x.id === def.id);
      if (!o) { o = { id: def.id, name: def.name, en: def.en, current: '' }; data.owners.push(o); }
      o.name = def.name; o.en = def.en;
      if (typeof o.current !== 'string') o.current = '';
    }
    for (const it of data.items) {
      if (!it.owner || !OWNER_DEFS.some((o) => o.id === it.owner)) it.owner = 'xiaoman';
    }
    const xm = data.owners.find((o) => o.id === 'xiaoman');
    // 旧数据只有顶层 current：第一次升级时把它当成小满的当前穿着
    if (!xm.current && data.current) xm.current = data.current;
    for (const o of data.owners) {
      const owned = data.items.filter((it) => ownerOf(it) === o.id);
      if (!owned.some((it) => it.id === o.current)) o.current = owned[0]?.id || '';
    }
    data.current = xm.current || '';
    return data;
  }
  function resolveOwner(data, input, fallback = 'xiaoman') {
    if (!Array.isArray(data.owners)) ensureOwners(data);
    const k = String(input ?? '').trim();
    if (!k) {
      const f = data.owners.find((o) => o.id === fallback) || data.owners[0];
      if (!f) throw bad('衣柜里还没有主人');
      return f;
    }
    const lower = k.toLowerCase();
    const o = data.owners.find((x) => x.id === k || x.name === k || String(x.en || '').toLowerCase() === lower);
    if (!o) throw bad(`找不到主人：${k}`);
    return o;
  }
  function ownerCurrent(data, ownerId) {
    const o = data.owners.find((x) => x.id === ownerId);
    return o ? (o.current || '') : '';
  }

  // ---------- 数据读写 ----------
  function defaultData() {
    const data = {
      version: 1,
      updatedAt: nowIso(),
      current: '',
      owners: OWNER_DEFS.map((o) => ({ ...o, current: '' })),
      items: [],
    };
    ensureOwners(data);
    return data;
  }
  function readData() {
    let text;
    try { text = fs.readFileSync(DATA_FILE, 'utf8'); }
    catch (err) {
      if (err && err.code === 'ENOENT') {
        // 第一次装好、还没有 wardrobe.json 时，自动建一个空衣柜，不让面板直接报错。
        const data = defaultData();
        try { writeData(data); }
        catch (e) { throw bad(`衣柜数据目录创建失败：${e.message}`, 500); }
        return data;
      }
      throw bad(`衣柜数据文件读不了：${DATA_FILE}`, 500);
    }
    let data;
    try { data = JSON.parse(text.replace(/^\uFEFF/, '')); }
    catch (err) { throw bad(`衣柜数据损坏（不是合法 JSON）：${err.message}`, 500); }
    if (!data || !Array.isArray(data.items)) throw bad('衣柜数据缺少 items 数组', 500);
    ensureOwners(data);
    return data;
  }
  function writeData(data) {
    ensureOwners(data);
    data.updatedAt = nowIso();
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${DATA_FILE}.tmp-${process.pid}-${Date.now()}`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
    fs.renameSync(tmp, DATA_FILE);
  }
  function resolveStored(p) {
    if (!p || typeof p !== 'string') return '';
    return path.isAbsolute(p) ? p : path.resolve(DATA_DIR, p);
  }
  function findItem(data, key, ownerInput) {
    const k = String(key ?? '').trim();
    if (!k) throw bad('缺少衣服 id');
    const scope = ownerInput ? resolveOwner(data, ownerInput) : null;
    const pool = scope ? data.items.filter((it) => ownerOf(it) === scope.id) : data.items;
    const exact = pool.find((it) => it.id === k);
    if (exact) return exact;
    const byName = pool.filter((it) => it.name === k);
    if (byName.length === 1) return byName[0];
    if (byName.length > 1) throw bad(`有多套同名衣服「${k}」，请加 owner 指定是谁的`);
    throw bad(`找不到这套衣服：${k}`, 404);
  }
  function categoriesOf(items) {
    const order = ['日常', '女仆', '校服', '职业', '婚纱礼服', '古风戏服', 'cos', '睡衣', '季节装', '居家'];
    const list = Array.isArray(items) ? items : (items && Array.isArray(items.items) ? items.items : []);
    const present = [...new Set(list.map((it) => it.category).filter(Boolean))];
    return [...order.filter((c) => present.includes(c)), ...present.filter((c) => !order.includes(c))];
  }
  function summarize(data, it) {
    const oid = ownerOf(it);
    const o = data.owners.find((x) => x.id === oid);
    return { ...it, owner: oid, ownerName: o ? o.name : '', isCurrent: it.id === ownerCurrent(data, oid) };
  }
  function stateOf(data, ownerInput) {
    const owner = resolveOwner(data, ownerInput);
    const ownedAll = data.items.filter((it) => ownerOf(it) === owner.id);
    const cur = ownedAll.find((it) => it.id === owner.current) || null;
    return {
      version: data.version || 1,
      updatedAt: data.updatedAt || '',
      owner: owner.id,
      ownerName: owner.name,
      owners: data.owners.map((o) => ({ id: o.id, name: o.name, en: o.en || '', current: o.current || '', count: data.items.filter((it) => ownerOf(it) === o.id).length })),
      current: owner.current || '',
      currentName: cur ? cur.name : '',
      categories: categoriesOf(ownedAll),
      count: ownedAll.length,
      total: ownedAll.length,
      totalAll: data.items.length,
      items: ownedAll.map((it) => summarize(data, it)),
    };
  }

  // ---------- 缩略图（交给本机 Pillow 脚本） ----------
  const THUMB_SCRIPT = path.join(HERE, 'thumbs.py');
  function makePreview(src, dst, max, quality) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    let lastErr = '';
    const dropEmpty = () => {
      try { if (fs.existsSync(dst) && fs.statSync(dst).size === 0) fs.rmSync(dst, { force: true }); } catch { /* ignore */ }
    };
    for (const py of PYTHONS) {
      if (path.isAbsolute(py) && !fs.existsSync(py)) continue;
      const r = spawnSync(py, [THUMB_SCRIPT, '--src', src, '--dst', dst, '--max', String(max), '--quality', String(quality)], { encoding: 'utf8', windowsHide: true, timeout: 30000 });
      if (!r.error && r.status === 0 && fs.existsSync(dst) && fs.statSync(dst).size > 0) return { ok: true };
      lastErr = (r.error && r.error.message) || (r.stderr || r.stdout || '').trim() || `exit ${r.status}`;
      dropEmpty();
    }
    dropEmpty();
    return { ok: false, error: lastErr || '找不到可用的 Python/Pillow（可选，只影响缩略图；装好后重试，或在插件配置里写 pythonPath）' };
  }
  function regenerateThumbs(item) {
    const warnings = [];
    const src = resolveStored(item.image);
    item.thumb = `thumbs/${item.id}.jpg`;
    const main = makePreview(src, path.join(THUMB_DIR, `${item.id}.jpg`), 480, 82);
    if (!main.ok) warnings.push(`成图缩略图生成失败：${main.error}`);
    const refs = Array.isArray(item.references) ? item.references : [];
    const old = Array.isArray(item.referenceThumbs) ? item.referenceThumbs.length : 0;
    item.referenceThumbs = [];
    refs.forEach((ref, i) => {
      const rel = `thumbs/refs/${item.id}-${i + 1}.jpg`;
      const r = makePreview(resolveStored(ref), path.join(DATA_DIR, rel), 900, 84);
      if (r.ok) item.referenceThumbs.push(rel);
      else { item.referenceThumbs.push(''); warnings.push(`参考图 ${i + 1} 预览生成失败：${r.error}`); }
    });
    for (let i = refs.length; i < old; i++) {
      try { fs.rmSync(path.join(REF_DIR, `${item.id}-${i + 1}.jpg`), { force: true }); } catch { /* ignore */ }
    }
    return warnings;
  }

  // ---------- 业务方法（界面与工具共用） ----------
  function getState(ownerInput) { return stateOf(readData(), ownerInput); }

  function getItem(key, ownerInput) {
    const data = readData();
    const it = findItem(data, key, ownerInput);
    return { ok: true, ...summarize(data, it), thumbPath: fs.existsSync(path.join(THUMB_DIR, `${it.id}.jpg`)) ? path.join(THUMB_DIR, `${it.id}.jpg`) : '' };
  }

  function renderPrompt(key, opts = {}) {
    const data = readData();
    const it = findItem(data, key, opts.owner);
    const variant = opts.variant === 'original' ? 'original' : 'current';
    const oid = ownerOf(it);
    const isFeiyu = oid === 'feiyu';
    const isGege = oid === 'gege';
    let text = variant === 'original' ? (it.originalPrompt || '') : (it.prompt || '');
    if (variant === 'current' && !text.trim()) {
      text = `画一张${it.name || '这套衣服'}的插画。${it.description || ''}`.trim();
    }
    return {
      ok: true, id: it.id, name: it.name, owner: ownerOf(it), variant, prompt: text,
      model: it.source?.model || 'doubao-seedream-5-0-flash-260915', size: it.source?.size || '1152x2048',
      references: (it.references || []).map((p) => resolveStored(p)),
      traits: it.traits || { earFins: false, tail: 'none' },
      note: isFeiyu
        ? '按菲语的角色设定整理：保留头顶两侧的鲸鱼鳍耳、头顶正中的细弯呆毛和身后的蓝鲸尾；服装以本套说明为准。可直接喂给火山方舟 seedream。'
        : isGege
          ? '按哥哥的参考形象整理：黑色短发、细黑框眼镜，普通人类耳朵，没有耳鳍也没有尾巴；服装以本套说明为准。可直接喂给火山方舟 seedream。'
          : (variant === 'original'
            ? '原稿逐字取自写真脚本，可能仍写着旧版的鳍耳要求（2026-12-19 前的版本）。'
            : '按 2026-12-19 的默认规范整理：普通人类耳朵、不画耳鳍。可直接喂给火山方舟 seedream。'),
    };
  }

  function setCurrent(key, ownerInput) {
    const data = readData();
    const it = findItem(data, key, ownerInput);
    const o = resolveOwner(data, ownerInput || ownerOf(it));
    if (ownerOf(it) !== o.id) throw bad(`「${it.name}」不是${o.name}的衣服`);
    let changed = false;
    if (o.current !== it.id) { o.current = it.id; changed = true; }
    if (o.id === 'xiaoman' && data.current !== it.id) { data.current = it.id; changed = true; }
    if (changed) writeData(data);
    return { ok: true, owner: { id: o.id, name: o.name }, current: { id: it.id, name: it.name }, message: `${o.name}今天穿：${it.name}`, savedAt: data.updatedAt };
  }

  function toList(input) {
    if (Array.isArray(input)) return input.map((x) => String(x).trim()).filter(Boolean);
    if (typeof input === 'string') return input.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    return [];
  }
  function saveItem(input) {
    if (!input || typeof input !== 'object') throw bad('缺少要保存的衣服数据');
    const data = readData();
    const rawId = typeof input.id === 'string' ? input.id.trim() : '';
    const existingIdx = rawId ? data.items.findIndex((it) => it.id === rawId) : -1;
    const isNew = existingIdx < 0;
    const now = nowIso();
    const newOwner = isNew ? resolveOwner(data, input.owner, 'xiaoman').id : '';
    let item;
    if (isNew) {
      let id = rawId;
      if (id) { if (!ID_RE.test(id)) throw bad('衣服 id 只能用小写字母、数字、- 和 _，且不超过 48 个字符'); }
      else {
        do { id = 'outfit-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); } while (data.items.some((it) => it.id === id));
      }
      item = {
        id, owner: newOwner, name: '', category: '未分类', occasion: '', image: '', thumb: `thumbs/${id}.jpg`, description: '', prompt: '', originalPrompt: '',
        references: [], referenceThumbs: [], tags: [], traits: { earFins: false, tail: 'none' },
        source: { script: '', args: [], model: 'doubao-seedream-5-0-flash-260915', size: '1152x2048', custom: true },
        createdAt: now, updatedAt: now,
      };
    } else {
      item = { ...data.items[existingIdx], traits: { ...(data.items[existingIdx].traits || {}) }, source: { ...(data.items[existingIdx].source || {}) } };
      item.owner = ownerOf(item);
      if (Object.prototype.hasOwnProperty.call(input, 'owner') && input.owner !== undefined && String(input.owner ?? '').trim()) item.owner = resolveOwner(data, input.owner).id;
    }
    const has = (k) => Object.prototype.hasOwnProperty.call(input, k);
    const str = (k, label, required, max) => {
      if (!has(k)) { if (required) throw bad(`缺少${label}`); return; }
      if (input[k] === undefined) return;
      const v = String(input[k] ?? '').trim();
      if (required && !v) throw bad(`${label}不能为空`);
      if (max && v.length > max) throw bad(`${label}太长了（最多 ${max} 个字符）`);
      item[k] = v;
    };
    str('name', '衣服名称', isNew, 60);
    str('category', '分类', false, 24);
    if (has('category') && !item.category) item.category = '未分类';
    str('occasion', '场合', false, 120);
    str('description', '描述', false, 4000);
    str('prompt', '提示词', false, 20000);
    if (isNew && !item.prompt.trim()) item.prompt = `${item.description || item.name}`.trim();
    if (isNew) item.originalPrompt = item.prompt;
    if (has('image')) {
      const raw = String(input.image ?? '').trim();
      if (raw) {
        const abs = resolveStored(raw);
        let st = null; try { st = fs.statSync(abs); } catch { /* missing */ }
        if (!st || !st.isFile()) throw bad(`成图文件不存在：${abs}`);
        item.image = slash(abs);
      } else if (isNew) throw bad('成图路径不能为空');
      else throw bad('成图路径不能为空');
    } else if (isNew) throw bad('缺少成图路径');
    if (has('references')) {
      const rawRefs = Array.isArray(input.references) ? input.references : toList(input.references);
      const refs = [];
      for (const r of rawRefs) {
        const s = String(r ?? '').trim(); if (!s) continue;
        const abs = resolveStored(s);
        if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) throw bad(`参考图不存在：${abs}`);
        refs.push(slash(abs));
      }
      item.references = [...new Set(refs)];
    }
    if (has('tags')) {
      const raw = Array.isArray(input.tags) ? input.tags : String(input.tags ?? '').split(/[,，、\s]+/);
      item.tags = [...new Set(raw.map((s) => String(s).trim()).filter(Boolean))];
    }
    if (has('earFins') || (input.traits && hasOwn(input.traits, 'earFins'))) {
      item.traits.earFins = Boolean(input.traits && hasOwn(input.traits, 'earFins') ? input.traits.earFins : input.earFins);
    }
    if (has('tail') || (input.traits && hasOwn(input.traits, 'tail'))) {
      const tail = String(input.traits && hasOwn(input.traits, 'tail') ? input.traits.tail : input.tail);
      if (!TAILS.has(tail)) throw bad('尾巴选项只能是 none / optional / present');
      item.traits.tail = tail;
    }
    // 本体特征由归属决定：菲语保留鳍耳/尾巴；哥哥按参考形象是人类，两者都固定关闭。
    if (ownerOf(item) === 'feiyu') { item.traits.earFins = true; item.traits.tail = 'present'; }
    if (ownerOf(item) === 'gege') { item.traits.earFins = false; item.traits.tail = 'none'; }
    if (has('occasion') || true) { /* noop, keeps shape explicit */ }
    item.updatedAt = now;
    const warnings = regenerateThumbs(item);
    if (isNew) {
      data.items.push(item);
      const own = data.owners.find((o) => o.id === ownerOf(item));
      if (own && !own.current) own.current = item.id;
    } else data.items[existingIdx] = item;
    writeData(data);
    return { ok: true, created: isNew, item: summarize(data, item), warnings };
  }
  function hasOwn(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }

  // ---------- HTTP ----------
  function sendJson(res, status, obj) {
    const body = Buffer.from(JSON.stringify(obj), 'utf8');
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length, 'Cache-Control': 'no-store' });
    res.end(body);
  }
  function sendFile(req, res, file, { cache = 'no-cache' } = {}) {
    let st;
    try { st = fs.statSync(file); } catch { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('not found'); return; }
    if (!st.isFile()) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': cache });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(file).on('error', () => { try { res.destroy(); } catch { /* ignore */ } }).pipe(res);
  }
  function hasBytes(file) {
    try { return fs.statSync(file).isFile() && fs.statSync(file).size > 0; } catch { return false; }
  }
  function readBody(req) {
    return new Promise((resolve, reject) => {
      const chunks = []; let size = 0;
      req.on('data', (c) => { size += c.length; if (size > 2_000_000) { reject(bad('请求体太大', 413)); req.destroy(); } else chunks.push(c); });
      req.on('end', () => { if (!chunks.length) return resolve({}); try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8').replace(/^\uFEFF/, ''))); } catch { reject(bad('请求体不是合法 JSON')); } });
      req.on('error', () => reject(bad('读取请求失败', 400)));
    });
  }

  async function handler(req, res) {
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      let p = decodeURIComponent(url.pathname);
      if (p.startsWith(ROUTE)) p = p.slice(ROUTE.length) || '/';
      const method = (req.method || 'GET').toUpperCase();
      if (p === '/api/state' && (method === 'GET' || method === 'HEAD')) return sendJson(res, 200, { ok: true, ...getState(url.searchParams.get('owner') || undefined) });
      if (p === '/api/item' && method === 'GET') return sendJson(res, 200, getItem(url.searchParams.get('id'), url.searchParams.get('owner') || undefined));
      if (p === '/api/prompt' && method === 'GET') return sendJson(res, 200, renderPrompt(url.searchParams.get('id'), { variant: url.searchParams.get('variant') || 'current', owner: url.searchParams.get('owner') || undefined }));
      if (p === '/api/current' && method === 'POST') {
        const body = await readBody(req); const out = setCurrent(body.id, body.owner); return sendJson(res, 200, { ...out, state: getState(out.owner && out.owner.id) });
      }
      if (p === '/api/items' && method === 'POST') {
        const body = await readBody(req); const out = saveItem(body.item || body); return sendJson(res, 200, { ...out, state: getState(out.item && out.item.owner) });
      }
      let m;
      if (method === 'GET' || method === 'HEAD') {
        if ((m = p.match(/^\/media\/thumb\/([a-z0-9_-]+)$/))) {
          const thumb = path.join(THUMB_DIR, `${m[1]}.jpg`);
          if (hasBytes(thumb)) return sendFile(req, res, thumb, { cache: 'private, max-age=300' });
          // 缩略图还没生成（比如刚新增、本机没装 Pillow）时退回成图，保证界面还能看到
          const it = findItem(readData(), m[1]); return sendFile(req, res, resolveStored(it.image), { cache: 'no-cache' });
        }
        if ((m = p.match(/^\/media\/full\/([a-z0-9_-]+)$/))) {
          const it = findItem(readData(), m[1]); return sendFile(req, res, resolveStored(it.image), { cache: 'no-cache' });
        }
        if ((m = p.match(/^\/media\/ref\/([a-z0-9_-]+)\/(\d+)$/))) {
          const it = findItem(readData(), m[1]); const i = Number(m[2]) - 1; const refs = it.references || [];
          if (i < 0 || i >= refs.length) throw bad('没有这张参考图', 404);
          const preview = path.join(REF_DIR, `${it.id}-${i + 1}.jpg`);
          return sendFile(req, res, hasBytes(preview) ? preview : resolveStored(refs[i]), { cache: 'private, max-age=300' });
        }
      }
      throw bad(`没有这个接口：${method} ${p}`, 404);
    } catch (err) {
      const status = err && err.status ? err.status : 400;
      if (!(err instanceof HttpError)) { try { ctx.logger?.warn?.(err); } catch { /* ignore */ } }
      if (!res.headersSent) sendJson(res, status, { ok: false, error: err && err.message ? err.message : String(err) });
      else { try { res.end(); } catch { /* ignore */ } }
    }
  }

  ctx.inject(['webServer'], (inner) => {
    const dispose = inner.webServer.register({ kind: 'prefix', path: ROUTE, handler });
    inner.effect(() => dispose, 'dsh-xiaoman-wardrobe: http routes');
  });

  // ---------- Agent 工具 ----------
  const objSchema = { type: 'object', additionalProperties: true };
  const textRender = (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }];
  const tools = [
    {
      name: 'wardrobe_list',
      description: '列出衣柜里的衣服（小满、菲语和哥哥共用），可按主人、分类或关键词筛选。返回各自当前穿着与每套的 id、主人、中文名、分类、场合、简介、标签、缩略图。',
      parameters: { type: 'object', properties: { owner: { type: 'string', description: '只看谁的衣服：小满 / 菲语 / 哥哥（或 xiaoman / feiyu / gege）；不传列出全部' }, category: { type: 'string', description: '按分类筛选，如 日常、女仆、校服、职业、婚纱礼服、古风戏服、cos、睡衣、季节装、居家' }, query: { type: 'string', description: '在名称、描述、标签、场合里搜索的关键词' } }, additionalProperties: false },
      output: { schema: objSchema, render: textRender },
      async execute(args = {}) {
        const data = readData();
        const scopedOwner = args.owner ? resolveOwner(data, args.owner) : null;
        const ownerItems = scopedOwner ? data.items.filter((it) => ownerOf(it) === scopedOwner.id) : data.items.slice();
        let items = ownerItems;
        if (args.category && args.category !== '全部') items = items.filter((it) => it.category === args.category);
        if (args.query && String(args.query).trim()) {
          const q = String(args.query).trim().toLowerCase();
          items = items.filter((it) => [it.id, it.name, it.category, it.occasion, it.description, ...(it.tags || [])].join(' ').toLowerCase().includes(q));
        }
        const curOwner = scopedOwner || resolveOwner(data, 'xiaoman');
        const cur = ownerItems.find((it) => it.id === ownerCurrent(data, curOwner.id));
        return {
          ok: true,
          owner: scopedOwner ? { id: scopedOwner.id, name: scopedOwner.name } : null,
          owners: data.owners.map((o) => ({ id: o.id, name: o.name, current: o.current || '', count: data.items.filter((it) => ownerOf(it) === o.id).length })),
          current: cur ? { id: cur.id, name: cur.name, owner: curOwner.id } : null,
          total: ownerItems.length, count: items.length, totalAll: data.items.length,
          categories: categoriesOf(ownerItems),
          items: items.map((it) => ({ id: it.id, owner: ownerOf(it), ownerName: resolveOwner(data, ownerOf(it)).name, name: it.name, category: it.category, occasion: it.occasion, description: it.description, tags: it.tags || [], traits: it.traits || {}, thumb: path.join(THUMB_DIR, `${it.id}.jpg`), isCurrent: it.id === ownerCurrent(data, ownerOf(it)) })),
        };
      },
    },
    {
      name: 'wardrobe_get',
      description: '取一套衣服的详情：描述、主人、成图路径、参考图路径（绝对路径）、tags、耳鳍/尾巴设定、原稿出处，以及当前可用的 prompt。',
      parameters: { type: 'object', properties: { id: { type: 'string', description: '衣服 id（也可传中文名）' }, owner: { type: 'string', description: '可选：小满 / 菲语 / 哥哥（或 xiaoman / feiyu / gege），同名时用来区分' } }, required: ['id'], additionalProperties: false },
      output: { schema: objSchema, render: textRender },
      async execute(args = {}) {
        const data = readData();
        const it = findItem(data, args.id, args.owner);
        return {
          ok: true, ...summarize(data, it),
          image: resolveStored(it.image), thumb: path.join(THUMB_DIR, `${it.id}.jpg`),
          references: (it.references || []).map((p) => resolveStored(p)),
          referenceThumbs: (it.referenceThumbs || []).map((p) => (p ? path.join(DATA_DIR, p) : '')),
        };
      },
    },
    {
      name: 'wardrobe_prompt',
      description: '把一套衣服的 prompt 渲染出来（中文自然语言，火山方舟 seedream 用）。默认返回按 2026-12-19 规范整理过的当前版（小满为普通人类耳朵）；variant="original" 可看写真脚本里的旧原稿。',
      parameters: { type: 'object', properties: { id: { type: 'string', description: '衣服 id（也可传中文名）' }, variant: { type: 'string', enum: ['current', 'original'], description: 'current=当前版（默认），original=旧原稿' }, owner: { type: 'string', description: '可选：小满 / 菲语 / 哥哥（或 xiaoman / feiyu / gege）' } }, required: ['id'], additionalProperties: false },
      output: { schema: objSchema, render: textRender },
      async execute(args = {}) { return renderPrompt(args.id, { variant: args.variant || 'current', owner: args.owner }); },
    },
    {
      name: 'wardrobe_set_current',
      description: '把某套衣服设为「今天穿」并持久化到 wardrobe.json；每个主人（小满 / 菲语 / 哥哥）各记各的今天穿什么，界面顶部会同步显示。',
      parameters: { type: 'object', properties: { id: { type: 'string', description: '衣服 id（也可传中文名）' }, owner: { type: 'string', description: '可选：小满 / 菲语 / 哥哥（或 xiaoman / feiyu / gege）；不传按衣服自己的主人' } }, required: ['id'], additionalProperties: false },
      output: { schema: objSchema, render: textRender },
      async execute(args = {}) { return setCurrent(args.id, args.owner); },
    },
    {
      name: 'wardrobe_save',
      description: '新增或编辑衣柜条目。不传 id（或 id 不存在）为新增，会生成缩略图；传已有 id 为编辑，只更新给出的字段。owner 指定归属（小满 / 菲语 / 哥哥，新增默认小满，编辑不传保持原样）。成图和参考图是这台电脑上的文件路径。',
      parameters: { type: 'object', properties: { id: { type: 'string', description: '已有条目 id 表示编辑；新增可省略' }, owner: { type: 'string', description: '归属：小满 / 菲语 / 哥哥（或 xiaoman / feiyu / gege）；新增不传默认小满' }, name: { type: 'string' }, category: { type: 'string' }, occasion: { type: 'string' }, description: { type: 'string' }, prompt: { type: 'string' }, image: { type: 'string', description: '成图文件绝对路径' }, references: { type: 'array', items: { type: 'string' } }, tags: { type: 'array', items: { type: 'string' } }, tail: { type: 'string', enum: ['none', 'optional', 'present'] }, earFins: { type: 'boolean' } }, additionalProperties: false },
      output: { schema: objSchema, render: textRender },
      async execute(args = {}) {
        // 工具里 id 不存在时按「新增并指定 id」处理；编辑仅当 id 已存在。
        return saveItem(args);
      },
    },
  ];
  for (const tool of tools) {
    ctx.effect(() => ctx.tools.register(tool), `dsh-xiaoman-wardrobe: tool ${tool.name}`);
  }

  // 调试口（不暴露成服务）：测试脚本可读
  ctx.on?.('dispose', () => { /* 无需清理 */ });
}
