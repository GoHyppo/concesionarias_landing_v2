#!/usr/bin/env node
// Fechas honestas (ver docs/FECHAS_HONESTAS.md).
//
// Modo normal (corre en `npm run verify`): chequeos duros sobre el frontmatter
// de los posts del blog. Falla si:
//   - updatedAt es anterior a publishedAt;
//   - publishedAt o updatedAt están en el futuro (más de 1 día, por husos);
//   - title / seoTitle / description anuncian un año posterior a la fecha
//     vigente del post (updatedAt o publishedAt): eso es simular novedad.
//
// Modo `--audit` (lo corre seo-ops y el reporte mensual; NO falla): para cada
// post con updatedAt busca, con git, el commit que puso ese valor y mide
// cuántas líneas del CUERPO cambiaron en ese commit. Si cambiaron menos de
// AUDIT_MIN_LINES, lo lista como "candidato a restaurar". Nunca corrige nada:
// la decisión es de una persona.
//
// Sin dependencias: solo Node y git.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const BLOG_DIR = join(ROOT, 'src/content/blog');
const AUDIT = process.argv.includes('--audit');
const AUDIT_MIN_LINES = 3;

function walk(dir) {
  let out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (/\.mdx?$/.test(name)) out.push(p);
  }
  return out;
}

function split(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { fm: m[1], body: m[2] } : { fm: '', body: text };
}

function field(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  if (!m) return null;
  return m[1].trim().replace(/^['"]|['"]$/g, '');
}

function toDate(v) {
  if (!v) return null;
  const d = new Date(v.slice(0, 10) + 'T00:00:00Z');
  return isNaN(d) ? null : d;
}

const iso = (d) => d.toISOString().slice(0, 10);

let files;
try {
  files = walk(BLOG_DIR);
} catch {
  console.log('check-dates: no hay src/content/blog, nada que chequear');
  process.exit(0);
}

const tomorrow = new Date(Date.now() + 36 * 3600 * 1000);
const errors = [];
const posts = [];

for (const f of files) {
  const rel = relative(ROOT, f);
  const { fm } = split(readFileSync(f, 'utf8'));
  const pub = toDate(field(fm, 'publishedAt'));
  const upd = toDate(field(fm, 'updatedAt'));
  const draft = /^true$/i.test(field(fm, 'draft') || '');
  posts.push({ rel, pub, upd, draft });
  if (!pub) continue;
  if (upd && upd < pub) errors.push(`${rel}: updatedAt ${iso(upd)} es anterior a publishedAt ${iso(pub)}`);
  if (!draft && pub > tomorrow) errors.push(`${rel}: publishedAt ${iso(pub)} está en el futuro`);
  if (upd && upd > tomorrow) errors.push(`${rel}: updatedAt ${iso(upd)} está en el futuro`);
  const effYear = (upd || pub).getUTCFullYear();
  for (const key of ['title', 'seoTitle', 'description']) {
    const v = field(fm, key) || '';
    for (const y of v.match(/\b20\d\d\b/g) || []) {
      if (Number(y) > effYear) {
        errors.push(`${rel}: ${key} menciona ${y} pero la fecha vigente del post es ${effYear} (no simular novedad)`);
      }
    }
  }
}

if (!AUDIT) {
  if (errors.length) {
    console.error(`check-dates: ${errors.length} error(es) de fechas honestas:`);
    for (const e of errors) console.error('  - ' + e);
    process.exit(1);
  }
  console.log(`check-dates: ok (${posts.length} posts, ${posts.filter((p) => p.upd).length} con updatedAt)`);
  process.exit(0);
}

// ---- --audit ----
function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}

function bodyAt(rev, rel) {
  try {
    return split(git(['show', `${rev}:${rel}`])).body;
  } catch {
    return null;
  }
}

function changedLines(a, b) {
  const A = a.split('\n').map((l) => l.trim()).filter(Boolean);
  const B = b.split('\n').map((l) => l.trim()).filter(Boolean);
  const count = (arr) => arr.reduce((m, l) => m.set(l, (m.get(l) || 0) + 1), new Map());
  const ca = count(A);
  const cb = count(B);
  let diff = 0;
  for (const [l, n] of ca) diff += Math.max(0, n - (cb.get(l) || 0));
  for (const [l, n] of cb) diff += Math.max(0, n - (ca.get(l) || 0));
  return diff;
}

try {
  git(['rev-parse', '--git-dir']);
} catch {
  console.log('check-dates --audit: sin git, no se puede auditar');
  process.exit(0);
}

const findings = [];
for (const p of posts.filter((x) => x.upd)) {
  let log;
  try {
    log = git(['log', '--format=%H', '-G', '^updatedAt:', '--', p.rel]).trim().split('\n').filter(Boolean);
  } catch {
    log = [];
  }
  if (!log.length) {
    findings.push(`${p.rel}: updatedAt ${iso(p.upd)} sin historial git (clon superficial?): revisar a mano`);
    continue;
  }
  const sha = log[0];
  const after = bodyAt(sha, p.rel);
  const before = bodyAt(`${sha}^`, p.rel);
  if (after === null) continue;
  if (before === null) continue; // el post nació con updatedAt (rescate con fecha original)
  const n = changedLines(before, after);
  if (n < AUDIT_MIN_LINES) {
    findings.push(`${p.rel}: updatedAt ${iso(p.upd)} puesto en ${sha.slice(0, 7)} con ${n} línea(s) de cuerpo cambiadas: candidato a restaurar`);
  }
}

if (errors.length) for (const e of errors) findings.unshift('[duro] ' + e);
if (!findings.length) {
  console.log(`check-dates --audit: sin candidatos (${posts.filter((p) => p.upd).length} posts con updatedAt revisados)`);
} else {
  console.log(`check-dates --audit: ${findings.length} candidato(s) para revisar (no se corrigió nada):`);
  for (const f of findings) console.log('  - ' + f);
}
