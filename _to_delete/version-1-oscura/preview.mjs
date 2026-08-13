/* Genera la carpeta "vista-previa/": una copia del sitio ya compilado pero con
   rutas relativas, para poder abrirlo con doble clic sin ningún servidor. */
import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('dist');
const out = path.resolve('vista-previa');

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else files.push(p);
  }
  return files;
}

for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
  const depth = path.relative(out, path.dirname(file)).split(path.sep).filter(Boolean).length;
  const up = depth === 0 ? './' : '../'.repeat(depth);
  let html = fs.readFileSync(file, 'utf8');

  // assets absolutos -> relativos
  html = html.replace(/(href|src)="\/(_astro\/[^"]+|favicon\.svg|robots\.txt)"/g, `$1="${up}$2"`);
  // enlaces internos a páginas
  html = html.replace(/href="\/proyectos\/([a-z0-9-]+)\/"/g, `href="${up}proyectos/$1/index.html"`);
  html = html.replace(/href="\/\?proyecto=([a-z0-9-]+)#contacto"/g, `href="${up}index.html?proyecto=$1#contacto"`);
  html = html.replace(/href="\/#([a-z]+)"/g, `href="${up}index.html#$1"`);
  html = html.replace(/href="\/"/g, `href="${up}index.html"`);
  fs.writeFileSync(file, html);
}

fs.writeFileSync(
  path.join(out, 'LEEME.txt'),
  'Esta carpeta es solo una VISTA PREVIA para abrir el sitio con doble clic en index.html.\r\n' +
    'No la edites: se regenera con "npm run vista-previa".\r\n' +
    'Para trabajar el sitio de verdad, editá los archivos de src/ y usá "npm run dev".\r\n'
);

console.log('vista-previa/ generada');
