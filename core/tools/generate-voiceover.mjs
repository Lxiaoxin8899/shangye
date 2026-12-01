#!/usr/bin/env node
/**
 * Generate per-beat Chinese voiceover MP3s using Gemini 3.8 Flash TTS + ffmpeg loudness normalization.
 *
 * Usage:
 *   node core/tools/generate-voiceover.mjs                     # Generate missing clips (resumable)
 *   node core/tools/generate-voiceover.mjs --force             # Regenerate all 51 clips
 *   node core/tools/generate-voiceover.mjs --only act01_b00,act04_b01 --force
 *   node core/tools/generate-voiceover.mjs --concurrency 4
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCRIPT_PATH = path.join(ROOT, 'core/tools/voiceover-script.json');
const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error('ERROR: GEMINI_API_KEY environment variable is not set.');
  process.exit(1);
}

const args = process.argv.slice(2);
const force = args.includes('--force');
const onlyIdx = args.indexOf('--only');
const onlySet = onlyIdx >= 0 && args[onlyIdx + 1]
  ? new Set(args[onlyIdx + 1].split(',').map((s) => s.trim()).filter(Boolean))
  : null;
const concIdx = args.indexOf('--concurrency');
const concurrency = Math.max(1, Math.min(6, Number(concIdx >= 0 ? args[concIdx + 1] : 1) || 1));
const paceIdx = args.indexOf('--pace');
const paceMs = Math.max(0, Number(paceIdx >= 0 ? args[paceIdx + 1] : 3800) || 3800);

const config = JSON.parse(fs.readFileSync(SCRIPT_PATH, 'utf8'));
const model = config.model || 'gemini-3.8-flash-tts';
const voice = config.voice || 'Charon';
const defaultStyle = config.defaultStyle || 'calm, confident, warm Mandarin tech keynote narrator';
const bitrate = config.bitrate || '48k';
const sampleRate = config.sampleRate || 24000;

const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function probeDuration(filePath) {
  const out = execFileSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=nw=1:nk=1',
    filePath
  ], { encoding: 'utf8' });
  return parseFloat(out.trim()) || 0;
}

async function synthesizeClip(clip) {
  const outPath = path.join(ROOT, clip.out);
  if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size > 4096) {
    const dur = probeDuration(outPath);
    return { id: clip.id, skipped: true, dur, bytes: fs.statSync(outPath).size };
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const style = clip.style || defaultStyle;
  const prompt = `[${style}] ${clip.text}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: clip.voice || voice }
        }
      }
    }
  };

  let lastErr = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!resp.ok) {
        const body = await resp.text().catch(() => '');
        const retrySecMatch = body.match(/retryDelay["']?\s*:\s*["']?(\d+(?:\.\d+)?)s/i) || body.match(/retry in (\d+(?:\.\d+)?)s/i);
        const err = new Error(`HTTP ${resp.status}: ${body.slice(0, 260)}`);
        if (retrySecMatch) err.retryAfterMs = Math.ceil(parseFloat(retrySecMatch[1]) * 1000) + 1500;
        throw err;
      }
      const data = await resp.json();
      const inline = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inline?.data) {
        throw new Error(`Missing inline audio data: ${JSON.stringify(data).slice(0, 300)}`);
      }
      const rawBuf = Buffer.from(inline.data, 'base64');
      const mime = String(inline.mimeType || 'audio/wav').toLowerCase();

      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vo-'));
      const isWav = mime.includes('wav') || rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
      const tmpIn = path.join(tmpDir, isWav ? 'in.wav' : 'in.pcm');
      const tmpOut = path.join(tmpDir, 'out.mp3');
      fs.writeFileSync(tmpIn, rawBuf);

      const ffArgs = isWav
        ? ['-y', '-i', tmpIn]
        : ['-y', '-f', 's16le', '-ar', String(sampleRate), '-ac', '1', '-i', tmpIn];

      ffArgs.push(
        '-af',
        'silenceremove=start_periods=1:start_silence=0.04:start_threshold=-55dB,areverse,silenceremove=start_periods=1:start_silence=0.22:start_threshold=-60dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=11',
        '-ar', String(sampleRate),
        '-ac', '1',
        '-b:a', bitrate,
        tmpOut
      );

      execFileSync('ffmpeg', ffArgs, { stdio: 'ignore' });
      fs.copyFileSync(tmpOut, outPath);
      fs.rmSync(tmpDir, { recursive: true, force: true });

      const dur = probeDuration(outPath);
      const bytes = fs.statSync(outPath).size;
      const expectedSec = clip.text.length / 4.2;
      const warn = dur < Math.max(2.0, expectedSec * 0.45) || dur > Math.max(15.0, expectedSec * 2.2)
        ? `WARN_DUR(exp~${expectedSec.toFixed(1)}s)`
        : '';
      return { id: clip.id, skipped: false, dur, bytes, warn };
    } catch (err) {
      lastErr = err;
      const waitMs = err.retryAfterMs || Math.min(35000, 4500 * attempt);
      console.warn(`[retry ${attempt}/10] ${clip.id}: ${err.message} (waiting ${waitMs}ms)`);
      await sleep(waitMs);
    }
  }
  throw new Error(`Failed ${clip.id} after 10 attempts: ${lastErr?.message}`);
}

const targets = config.clips.filter((c) => !onlySet || onlySet.has(c.id));
console.log(`Synthesizing ${targets.length} clips via ${model} (voice=${voice}, concurrency=${concurrency})...`);

const results = new Array(targets.length);
let cursor = 0;
let doneCount = 0;

async function worker() {
  while (true) {
    const idx = cursor++;
    if (idx >= targets.length) break;
    const clip = targets[idx];
    const r = await synthesizeClip(clip);
    results[idx] = r;
    doneCount++;
    const tag = r.skipped ? 'SKIP' : 'GEN ';
    const warn = r.warn ? `  <-- ${r.warn}` : '';
    console.log(`[${String(doneCount).padStart(2, '0')}/${targets.length}] ${tag} ${r.id} (${clip.page}) ${r.dur.toFixed(2)}s ${(r.bytes / 1024).toFixed(1)}KB${warn}`);
    if (!r.skipped && paceMs > 0) await sleep(paceMs);
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

const totalDur = results.reduce((a, r) => a + r.dur, 0);
const totalBytes = results.reduce((a, r) => a + r.bytes, 0);
console.log(`\nDONE: ${results.length} clips, total ${(totalDur / 60).toFixed(2)} min, ${(totalBytes / 1048576).toFixed(2)} MB.`);
