import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'vendor'), { recursive: true });
fs.mkdirSync(path.join(www, 'assets'), { recursive: true });

for (const file of ['index.html', 'i18n.js', 'districts.js', 'office3d.js', 'native-bridge.js', 'daily.js', 'events.js', 'profile.js', 'studio-intro.js']) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(www, file));
}
for (const asset of ['icon.png']) {
  const src = path.join(root, 'assets', asset);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(www, 'assets', asset));
}
if (fs.existsSync(path.join(root, 'vendor', 'three.min.js'))) {
  fs.copyFileSync(
    path.join(root, 'vendor', 'three.min.js'),
    path.join(www, 'vendor', 'three.min.js')
  );
}
console.log('Built www/ for Capacitor.');
