import { readFileSync } from 'node:fs';
import { versionInfo } from '../version.mjs';

const image = process.argv[2] || process.env.IMAGE || '';
const lines = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8').split(/\r?\n/);
const start = lines.findIndex(line => line.trim() === `## ${versionInfo.version}`);
let section = '';
if (start !== -1) {
  const rest = lines.slice(start + 1);
  const next = rest.findIndex(line => /^##\s/.test(line));
  section = (next === -1 ? rest : rest.slice(0, next)).join('\n').trim();
}
const output = [section || `发布版本 ${versionInfo.version}。`];
if (image) {
  output.push('', `预构建镜像：\`${image}:${versionInfo.version}\`。AMD64 与 ARM64 镜像已发布，\`latest\` 已同步。`);
}
process.stdout.write(output.join('\n') + '\n');
