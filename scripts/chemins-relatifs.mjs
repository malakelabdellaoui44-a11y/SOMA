// Après `next build` : rend les URL des polices relatives au fichier CSS,
// pour que le site exporté fonctionne depuis n'importe quel dossier.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const dossier = 'out/_next/static/css';
for (const f of readdirSync(dossier).filter(f => f.endsWith('.css'))) {
  const p = join(dossier, f);
  const avant = readFileSync(p, 'utf8');
  const apres = avant.replace(/url\((?:\.\/)?_next\/static\/media\//g, 'url(../media/');
  if (apres !== avant) { writeFileSync(p, apres); console.log('chemins corrigés :', f); }
}

// Renomme out/_next en out/assets : certains hébergeurs réservent les noms
// qui commencent par « _ ». Les références sont mises à jour dans le HTML et les scripts.
import { renameSync, existsSync, rmSync } from 'node:fs';
const liste = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? liste(join(d, e.name)) : [join(d, e.name)]);
if (existsSync('out/_next')) {
  if (existsSync('out/assets')) rmSync('out/assets', { recursive: true });
  renameSync('out/_next', 'out/assets');
  for (const p of liste('out').filter(p => /\.(html|js|txt)$/.test(p))) {
    const avant = readFileSync(p, 'utf8');
    const apres = avant.replaceAll('./_next/', './assets/');
    if (apres !== avant) writeFileSync(p, apres);
  }
  console.log('dossier _next renommé en assets');
}
