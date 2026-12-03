#!/usr/bin/env node
// forge – poster art for THD Room Finder, adapted from THD-AI/paper-studio's forge.
//
//   node forge.mjs show <board>                         the prompt that would be sent, nothing drawn
//   node forge.mjs draw <board>                         one new round of candidates (costs money)
//   node forge.mjs check <board> [round]                alpha and edge statistics of a round
//   node forge.mjs sheet <board>                        contact sheet of every round, for triage
//   node forge.mjs approve <board> <round> <candidate> ["note"]
//
// A board is boards/<id>.json. Every image is an EDIT of real references; a board
// without a reference is refused. Candidates go to raw/<id>/r<N>/c<k>.png, rebuilt
// from pixels only, with draw.json beside them. A round is never overwritten.
//
// OPENAI_API_KEY comes from the environment, else from dotPrivate/.env. It is put
// into one request header in memory and is never printed, logged or written.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(HERE, 'raw');
const OUT = path.join(HERE, 'out');
const DOTPRIVATE_ENV = path.resolve(HERE, '..', '..', '..', '..', '..', '.env');
const CFG = readJson(path.join(HERE, 'forge.json'));
const SECTIONS = ['USE', 'INPUTS', 'SCENE', 'OBJECTS', 'COMPOSITION', 'STYLE', 'TEXT', 'AVOID'];

// ───────────────────────────── shared ─────────────────────────────

function die(msg) {
  console.error(`forge: ${msg}`);
  process.exit(1);
}

function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

function saveJson(file, data) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function sha256(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

const rel = (file) => path.relative(HERE, file).replaceAll('\\', '/');

/** The key, and where it came from. The value never leaves this process except in the request header. */
function apiKey() {
  if (process.env.OPENAI_API_KEY) return { key: process.env.OPENAI_API_KEY.trim(), source: 'environment' };
  if (existsSync(DOTPRIVATE_ENV)) {
    for (const line of readFileSync(DOTPRIVATE_ENV, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*(?:export\s+)?OPENAI_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return { key: m[1].replace(/^["']|["']$/g, ''), source: 'dotPrivate/.env' };
    }
  }
  die('OPENAI_API_KEY not found in the environment or in dotPrivate/.env');
}

/** Any text that might echo the key back (an API error, say) goes through this before it is shown or saved. */
function scrub(text, key) {
  return String(text).split(key).join('[key]').replace(/sk-[A-Za-z0-9_-]{12,}/g, '[key]');
}

// ───────────────────────────── boards ─────────────────────────────

function loadBoard(id) {
  if (!id) die('which board? e.g. node forge.mjs draw cryostat');
  const file = path.join(HERE, 'boards', `${id}.json`);
  if (!existsSync(file)) die(`no such board: boards/${id}.json`);
  const board = readJson(file);
  if (board.id !== id) die(`boards/${id}.json says id "${board.id}"`);
  return board;
}

function sources() {
  const file = path.join(HERE, 'refs', 'sources.json');
  return existsSync(file) ? readJson(file) : {};
}

/** The references of a board, in the order they are sent, each with its one job. */
function references(board) {
  const src = sources();
  return (board.references ?? []).map((r, i) => {
    const file = path.resolve(HERE, r.file);
    return { n: i + 1, file, role: r.role, source: src[r.file.replaceAll('\\', '/')] ?? null };
  });
}

function sizeOf(board) {
  const m = /^(\d+)x(\d+)$/.exec(board.size ?? '');
  if (!m) die(`${board.id}: size must be WIDTHxHEIGHT`);
  return [Number(m[1]), Number(m[2])];
}

function buildPrompt(board) {
  const p = board.prompt ?? {};
  const h = CFG.house;
  const [w, h2] = sizeOf(board);
  const parts = {
    USE: board.background === 'transparent'
      ? `${p.use} ${w}×${h2} px, transparent background. It is one separate element of a figure: it will be cut out, layered, masked and moved over other layers, so it must stand alone.`
      : `${p.use} ${w}×${h2} px, a full picture that fills the frame.`,
    INPUTS: references(board).map((r) => `Image ${r.n} – ${r.role}`).join('\n'),
    SCENE: p.scene,
    OBJECTS: `(all of them, nothing else) ${p.objects.join('; ')}.`,
    COMPOSITION: `${p.composition} ${h.background}`,
    STYLE: [h.style, p.field ?? h.field, p.style_extra].filter(Boolean).join(' '),
    TEXT: h.text,
    AVOID: [h.avoid, p.avoid_extra].filter(Boolean).join(' '),
  };
  return SECTIONS.map((s) => (s === 'INPUTS' ? `INPUTS:\n${parts[s]}` : `${s}: ${parts[s]}`)).join('\n');
}

/** Everything that must be true before money is spent. */
function lint(board) {
  const problems = [];
  const refs = references(board);
  if (!refs.length) problems.push('no reference – the forge never draws from a text prompt alone');
  for (const r of refs) {
    if (!existsSync(r.file)) problems.push(`reference missing: ${rel(r.file)}`);
    if (!r.role) problems.push(`reference ${rel(r.file)} has no stated role`);
    if (!r.source) problems.push(`reference ${rel(r.file)} is not recorded in refs/sources.json (origin and licence)`);
  }
  const [w, h] = sizeOf(board);
  if (w % 16 || h % 16) problems.push(`size ${w}x${h} is not divisible by 16`);
  if (Math.max(w / h, h / w) > 3) problems.push('aspect ratio beyond 3:1');
  if (w * h < 655360) problems.push(`${w}x${h} is below the model's minimum pixel budget`);
  if (Math.max(w, h) > 3840) problems.push('longest edge above 3840 px');
  if (!['transparent', 'opaque'].includes(board.background)) problems.push('background must be "transparent" or "opaque"');
  if (!(board.candidates >= 1 && board.candidates <= 4)) problems.push('candidates must be 1 to 4');
  for (const k of ['use', 'scene', 'objects', 'composition']) if (!board.prompt?.[k]?.length) problems.push(`prompt.${k} is missing`);
  if (!board.purpose) problems.push('purpose is missing');
  if (!problems.length && buildPrompt(board).length > 6000) problems.push('prompt is over 6000 characters');
  return problems;
}

// ───────────────────────────── pixels ─────────────────────────────

/** Rebuild from pixels: decode to raw RGBA, encode a new PNG. No EXIF, XMP, C2PA or text chunk survives. */
async function pixelsOnly(input, dst) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(dst);
  return { width: info.width, height: info.height };
}

/** Chunk types of a PNG file, to prove what is and is not in it. */
function pngChunks(file) {
  const b = readFileSync(file);
  const types = [];
  for (let o = 8; o < b.length; ) {
    const len = b.readUInt32BE(o);
    types.push(b.toString('latin1', o + 4, o + 8));
    o += 12 + len;
  }
  return [...new Set(types)];
}

/** Alpha and edge statistics of one candidate. Numbers only; the judgement is made by looking. */
async function stats(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const n = w * h;
  let clear = 0, solid = 0, ink = 0, tint = 0, other = 0;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  const edge = { left: 0, right: 0, top: 0, bottom: 0 };
  const band = Math.max(2, Math.round(Math.min(w, h) * 0.01));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = data[i + 3];
      if (a <= 8) { clear++; continue; }
      if (a >= 247) solid++;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (lum < 110) ink++;
      else if (Math.abs(r - 232) < 28 && Math.abs(g - 230) < 28 && Math.abs(b - 250) < 28 && b >= r) tint++;
      else other++;
      if (a > 40) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x < band) edge.left++; if (x >= w - band) edge.right++;
        if (y < band) edge.top++; if (y >= h - band) edge.bottom++;
      }
    }
  }
  const pct = (v) => Math.round((v / n) * 1000) / 10;
  const corners = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].map(([x, y]) => data[(y * w + x) * 4 + 3]);
  return {
    size: `${w}x${h}`,
    transparent_pct: pct(clear),
    opaque_pct: pct(solid),
    ink_pct: pct(ink),
    lavender_pct: pct(tint),
    other_colour_pct: pct(other),
    corner_alpha: corners,
    bbox: x1 < 0 ? null : { x0, y0, x1, y1, margin_px: { left: x0, top: y0, right: w - 1 - x1, bottom: h - 1 - y1 } },
    touches_edge: Object.fromEntries(Object.entries(edge).map(([k, v]) => [k, v > 0])),
    png_chunks: pngChunks(file),
  };
}

// ───────────────────────────── draw ─────────────────────────────

const MIME = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

/** One POST to /v1/images/edits. node:https, because a round at this quality can take longer than fetch waits. */
async function imagesEdit(fields, refs, key, mask) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, String(v));
  for (const r of refs) {
    const type = MIME[path.extname(r.file).toLowerCase()] ?? die(`unsupported reference type: ${rel(r.file)}`);
    form.append('image[]', new Blob([readFileSync(r.file)], { type }), path.basename(r.file));
  }
  // A mask limits the edit to its transparent pixels on the first image; everything else is kept.
  if (mask) form.append('mask', new Blob([readFileSync(mask)], { type: 'image/png' }), path.basename(mask));
  const packed = new Response(form);
  const body = Buffer.from(await packed.arrayBuffer());
  const text = await new Promise((resolve, reject) => {
    const req = https.request(CFG.api, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': packed.headers.get('content-type'),
        'Content-Length': body.length,
      },
      timeout: 30 * 60 * 1000,
    }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    req.on('timeout', () => req.destroy(new Error('no answer within 30 minutes')));
    req.on('error', reject);
    req.end(body);
  });
  try {
    return JSON.parse(text);
  } catch {
    return { error: { message: text.slice(0, 300) } };
  }
}

function nextRound(boardDir) {
  let n = 1;
  while (existsSync(path.join(boardDir, `r${n}`))) n++;
  return n;
}

async function cmdDraw(id) {
  const board = loadBoard(id);
  const problems = lint(board);
  if (problems.length) die(`${id}: nothing drawn –\n  ` + problems.join('\n  '));
  const { key, source } = apiKey();
  const refs = references(board);
  const prompt = buildPrompt(board);
  const { model, quality, complexity, output_format: format } = CFG.image;
  const fields = {
    model, prompt, size: board.size, quality, complexity,
    n: board.candidates, background: board.background, output_format: format,
  };
  const round = nextRound(path.join(RAW, id));
  const dir = path.join(RAW, id, `r${round}`);
  // The round folder is claimed before any money is spent: a paid answer must
  // always have somewhere to land, and an existing round is never written into.
  mkdirSync(path.join(RAW, id), { recursive: true });
  mkdirSync(dir, { recursive: false });
  console.log(`${id} r${round}: ${board.candidates} candidates, ${refs.length} references, key from ${source}`);
  const started = new Date();
  const mask = board.mask ? path.resolve(HERE, board.mask) : null;
  if (mask && !existsSync(mask)) die(`mask missing: ${board.mask}`);
  const data = await imagesEdit(fields, refs, key, mask);
  if (data.error || !Array.isArray(data.data)) {
    const message = scrub(JSON.stringify(data.error ?? data).slice(0, 400), key);
    saveJson(path.join(dir, 'failed.json'), { board: id, round, time: started.toISOString(), error: message });
    die(`${id}: draw failed – ${message}`);
  }
  const files = [];
  for (const [i, item] of data.data.entries()) {
    const dst = path.join(dir, `c${i + 1}.png`);
    await pixelsOnly(Buffer.from(item.b64_json, 'base64'), dst);
    files.push({ file: rel(dst), sha256: sha256(dst), stats: await stats(dst) });
  }
  const usage = data.usage ?? null;
  const rate = CFG.image.usd_per_1m_output_tokens;
  saveJson(path.join(dir, 'draw.json'), {
    board: id,
    round,
    purpose: board.purpose,
    time: started.toISOString(),
    seconds: Math.round((Date.now() - started) / 100) / 10,
    endpoint: CFG.api,
    settings: Object.fromEntries(Object.entries(fields).filter(([k]) => k !== 'prompt')),
    prompt,
    references: refs.map((r) => ({ image: r.n, file: rel(r.file), sha256: sha256(r.file), role: r.role, licence: r.source?.licence ?? null })),
    mask: mask ? { file: rel(mask), sha256: sha256(mask) } : null,
    usage,
    est_usd: usage?.output_tokens ? Math.round((usage.output_tokens * rate) / 1e4) / 100 : null,
    est_usd_note: usage?.output_tokens ? `output tokens × $${rate} per million – an estimate, not the invoice` : 'the API returned no usage',
    candidates: files,
  });
  for (const f of files) {
    const s = f.stats;
    console.log(`  ${f.file}  transparent ${s.transparent_pct}%  ink ${s.ink_pct}%  lavender ${s.lavender_pct}%  other ${s.other_colour_pct}%  edges ${Object.entries(s.touches_edge).filter(([, v]) => v).map(([k]) => k).join(',') || 'none'}`);
  }
  console.log(`  usage: ${usage ? JSON.stringify(usage) : 'not reported'}`);
}

// ───────────────────────────── check ─────────────────────────────

function rounds(id) {
  const dir = path.join(RAW, id);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((d) => /^r\d+$/.test(d)).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
}

function candidates(id, round) {
  const dir = path.join(RAW, id, round);
  return readdirSync(dir).filter((f) => /^c\d+\.png$/.test(f)).sort().map((f) => path.join(dir, f));
}

async function cmdCheck(id, round) {
  loadBoard(id);
  const all = rounds(id);
  if (!all.length) die(`${id}: nothing drawn yet`);
  for (const r of round ? [`r${String(round).replace(/^r/, '')}`] : all) {
    for (const file of candidates(id, r)) console.log(rel(file), JSON.stringify(await stats(file)));
  }
}

// ───────────────────────────── sheet ─────────────────────────────

/** Grey checker tile, so transparency shows on the sheet. */
function checker(w, h, cell = 16) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><pattern id="p" width="${cell * 2}" height="${cell * 2}" patternUnits="userSpaceOnUse"><rect width="${cell * 2}" height="${cell * 2}" fill="#ffffff"/><rect width="${cell}" height="${cell}" fill="#e9e9ee"/><rect x="${cell}" y="${cell}" width="${cell}" height="${cell}" fill="#e9e9ee"/></pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

async function cmdSheet(id) {
  const board = loadBoard(id);
  const all = rounds(id);
  if (!all.length) die(`${id}: nothing drawn yet`);
  const [bw, bh] = sizeOf(board);
  const tw = 560, th = Math.round((tw * bh) / bw), pad = 24, cap = 34;
  const rows = all.map((r) => candidates(id, r));
  const cols = Math.max(...rows.map((r) => r.length));
  const W = cols * tw + (cols + 1) * pad, H = rows.length * (th + cap) + (rows.length + 1) * pad;
  const layers = [];
  const labels = [];
  const tile = await checker(tw, th);
  for (const [ri, row] of rows.entries()) {
    for (const [ci, file] of row.entries()) {
      const left = pad + ci * (tw + pad), top = pad + ri * (th + cap + pad);
      layers.push({ input: tile, left, top });
      layers.push({ input: await sharp(file).resize(tw, th, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(), left, top });
      labels.push(`<text x="${left}" y="${top + th + 23}" font-family="Consolas, monospace" font-size="16" fill="#1c1917">${rel(file)}</text>`);
    }
  }
  layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${labels.join('')}</svg>`), left: 0, top: 0 });
  const out = path.join(RAW, id, 'sheet.png');
  await sharp({ create: { width: W, height: H, channels: 3, background: '#d6d3d1' } }).composite(layers).png().toFile(out);
  console.log(out);
}

// ───────────────────────────── approve ─────────────────────────────

async function cmdApprove(id, round, cand, note) {
  const board = loadBoard(id);
  if (!round || !cand) die('usage: node forge.mjs approve <board> <round> <candidate> ["note"]');
  const r = `r${String(round).replace(/^r/, '')}`, c = `c${String(cand).replace(/^c/, '')}`;
  const src = path.join(RAW, id, r, `${c}.png`);
  if (!existsSync(src)) die(`no such candidate: ${rel(src)}`);
  const drawn = readJson(path.join(RAW, id, r, 'draw.json'));
  mkdirSync(OUT, { recursive: true });
  const dst = path.join(OUT, `${id}.png`);
  await pixelsOnly(src, dst);
  const manifestFile = path.join(OUT, 'manifest.json');
  const manifest = existsSync(manifestFile) ? readJson(manifestFile) : { _note: 'Approved forge elements. One entry per board; history keeps what an entry replaced.', elements: {} };
  const src_all = sources();
  const previous = manifest.elements[id];
  manifest.elements[id] = {
    file: rel(dst),
    sha256: sha256(dst),
    size: board.size,
    purpose: board.purpose,
    source: { round: r, candidate: c, file: rel(src), sha256: sha256(src) },
    model: drawn.settings.model,
    settings: drawn.settings,
    approved: new Date().toISOString(),
    approved_by: note?.by ?? 'agent, first pass – the owner has not looked yet',
    note: note?.text ?? null,
    references: drawn.references.map((ref) => ({ ...ref, ...(src_all[ref.file.replace(/^refs\//, 'refs/')] ?? {}) })),
    history: [...(previous?.history ?? []), ...(previous ? [{ source: previous.source, sha256: previous.sha256, approved: previous.approved }] : [])],
  };
  saveJson(manifestFile, manifest);
  console.log(`${id}: ${rel(src)} → ${rel(dst)}`);
}

// ───────────────────────────── main ─────────────────────────────

const [cmd, ...args] = process.argv.slice(2);
switch (cmd) {
  case 'show': {
    const board = loadBoard(args[0]);
    console.log(buildPrompt(board));
    const problems = lint(board);
    console.log(problems.length ? `\nLINT FAIL\n  ${problems.join('\n  ')}` : `\nlint ok, ${buildPrompt(board).length} characters`);
    break;
  }
  case 'draw': await cmdDraw(args[0]); break;
  case 'check': await cmdCheck(args[0], args[1]); break;
  case 'sheet': await cmdSheet(args[0]); break;
  case 'approve': await cmdApprove(args[0], args[1], args[2], args[3] ? { text: args[3] } : null); break;
  default:
    console.log('usage: node forge.mjs <show|draw|check|sheet|approve> <board> …   (see README.md)');
    process.exit(cmd ? 1 : 0);
}
