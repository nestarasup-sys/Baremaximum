import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, statSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cli = resolve(root, 'node_modules/@remotion/cli/remotion-cli.js');
const runId = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const out = resolve(root, 'out/smoke', runId);
mkdirSync(out, {recursive: true});

const run = (command, args, timeout = 180_000) => {
  const result = spawnSync(command, args, {cwd: root, encoding: 'utf8', timeout, windowsHide: true, maxBuffer: 8 * 1024 * 1024});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed (${result.status})\n${result.stdout}\n${result.stderr}`);
  return result.stdout;
};

const compositions = run(process.execPath, [cli, 'compositions', 'src/index.tsx']);
if (!/Seed\s+30\s+1280x720\s+120\s+\(4\.00 sec\)/.test(compositions)) {
  throw new Error(`Seed metadata did not match expected 1280x720/30fps/120 frames:\n${compositions}`);
}
if (!/Premium20\s+30\s+1280x720\s+600\s+\(20\.00 sec\)/.test(compositions)) {
  throw new Error(`Premium20 metadata did not match expected 1280x720/30fps/600 frames:\n${compositions}`);
}

const mp4 = resolve(out, 'seed-smoke.mp4');
run(process.execPath, [cli, 'render', 'src/index.tsx', 'Seed', mp4, '--frames=0-4', '--codec=h264', '--gl=swiftshader']);
if (statSync(mp4).size === 0) throw new Error('Smoke MP4 is empty');
const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_read_frames', '-of', 'json', mp4]));
const stream = probe.streams?.[0];
if (!stream || stream.codec_name !== 'h264' || stream.width !== 1280 || stream.height !== 720 || stream.r_frame_rate !== '30/1' || Number(stream.nb_read_frames) !== 5) {
  throw new Error(`Smoke MP4 metadata mismatch: ${JSON.stringify(stream)}`);
}

const still = (frame, filename) => {
  const target = resolve(out, filename);
  run(process.execPath, [cli, 'still', 'src/index.tsx', 'Seed', target, `--frame=${frame}`, '--image-format=png', '--gl=swiftshader']);
  return target;
};
const f90a = still(90, 'f90-a.png');
still(30, 'f30.png');
const f90b = still(90, 'f90-b.png');
const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
if (hash(f90a) !== hash(f90b)) throw new Error('Out-of-order stills at frame 90 did not reproduce byte-for-byte');

console.log(`Smoke passed: metadata, 5-frame H.264 (${stream.width}x${stream.height}), out-of-order still hash ${hash(f90a)}`);
