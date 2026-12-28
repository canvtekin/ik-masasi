import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcPath = path.join(root, 'node_modules/three/build/three.module.min.js');
const outDir = path.join(root, 'vendor');
const outPath = path.join(outDir, 'three.min.js');

const src = fs.readFileSync(srcPath, 'utf8');
const idx = src.lastIndexOf('export{');
if (idx === -1) throw new Error('Could not find export{...} in three.module.min.js');

const body = src.slice(0, idx);
const exportTail = src.slice(idx + 'export{'.length).replace(/};\s*$/, '');
const props = exportTail.split(',').map(pair => {
  const parts = pair.trim().split(/\s+as\s+/);
  return parts.length === 2 ? `${parts[1]}:${parts[0]}` : parts[0];
}).join(',');

const bundle = `window.THREE=(function(){\n${body}\nreturn {${props}};\n})();\n`;
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, bundle, 'utf8');
console.log('Generated vendor/three.min.js:', (bundle.length / 1024).toFixed(1), 'KB');
