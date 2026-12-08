#!/usr/bin/env node
/**
 * render_mix.mjs — Bake a Cinetic-curated SFX + Music cue sheet into a loudness-normalized
 * WAV master for HyperFrames or FFmpeg pipelines.
 *
 * Usage:
 *   node scripts/render_mix.mjs cues.json [--out assets/audio/master_mix.wav] [--lufs -16]
 *
 * cues.json format:
 * {
 *   "duration": 32.0,
 *   "bed": { "src": "public/music/bed.mp3", "startFrom": 6.41, "volume": 0.55, "fadeIn": 0.15, "fadeOut": 1.3 },
 *   "cues": [
 *     { "t": 2.467, "id": "mixkit-2997", "db": -12 },
 *     { "t": 7.400, "id": "mixkit-1125", "db": -15 }
 *   ]
 * }
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const cueFile = args[0];
if (!cueFile) {
  console.error('Usage: node render_mix.mjs <cues.json> [--out assets/audio/master_mix.wav] [--lufs -16]');
  process.exit(1);
}
const flag = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : dflt;
};

const spec = JSON.parse(fs.readFileSync(cueFile, 'utf8'));
const outPath = flag('out', spec.out ?? 'assets/audio/master_mix.wav');
const targetLufs = Number(flag('lufs', spec.lufs ?? -16));
const dur = Number(spec.duration);
const sfxIndexPath = path.resolve(process.cwd(), 'public/sfx/sfx.json');
const sfxIndex = fs.existsSync(sfxIndexPath) ? JSON.parse(fs.readFileSync(sfxIndexPath, 'utf8')) : {};

const inputs = ['-f', 'lavfi', '-t', String(dur), '-i', 'anullsrc=r=48000:cl=stereo'];
const filters = [];
const mixLabels = ['[0:a]'];
let idx = 1;

if (spec.bed?.src && fs.existsSync(spec.bed.src)) {
  const startFrom = Number(spec.bed.startFrom ?? 0);
  const vol = Number(spec.bed.volume ?? 0.55);
  const fadeIn = Number(spec.bed.fadeIn ?? 0.15);
  const fadeOut = Number(spec.bed.fadeOut ?? 1.2);
  inputs.push('-ss', String(startFrom), '-t', String(dur), '-i', spec.bed.src);
  const fadeOutStart = Math.max(0, dur - fadeOut).toFixed(3);
  filters.push(
    `[${idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${vol},afade=t=in:st=0:d=${fadeIn},afade=t=out:st=${fadeOutStart}:d=${fadeOut}[bed]`
  );
  mixLabels.push('[bed]');
  idx++;
}

for (const c of spec.cues ?? []) {
  const meta = sfxIndex[c.id];
  const file = c.src ?? (meta ? path.resolve(process.cwd(), 'public', meta.src) : null);
  if (!file || !fs.existsSync(file)) {
    console.warn(`Skipping missing cue "${c.id}"`);
    continue;
  }
  const leadSec = Number(c.leadMs ?? meta?.leadMs ?? 0) / 1000;
  const delayMs = Math.max(0, Math.round((Number(c.t) - leadSec) * 1000));
  const gain = Math.pow(10, Number(c.db ?? -12) / 20).toFixed(4);
  const label = `c${idx}`;
  inputs.push('-i', file);
  filters.push(
    `[${idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${gain},adelay=${delayMs}|${delayMs}[${label}]`
  );
  mixLabels.push(`[${label}]`);
  idx++;
}

filters.push(
  `${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=first:normalize=0,loudnorm=I=${targetLufs}:TP=-1.5:LRA=9[out]`
);

fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
const ffArgs = ['-y', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-c:a', 'pcm_s16le', '-ar', '48000', outPath];
const res = spawnSync('ffmpeg', ffArgs, { stdio: 'inherit' });
if (res.status !== 0) process.exit(res.status ?? 1);
console.log(`Mixed & normalized -> ${outPath} (${targetLufs} LUFS, -1.5 dBTP)`);
