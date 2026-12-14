// Baut dist/index.html (eine Datei, offline lauffähig) und dist/piper.js (natürliche Stimme fürs Web)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { build } from 'esbuild';
const nm = p => readFileSync(new URL('../node_modules/' + p, import.meta.url), 'utf8').replace(/\/\/# sourceMappingURL=\S+/g, '');
let html = readFileSync(new URL('./app.html', import.meta.url), 'utf8');
const parts = {
  '/*PDFJS*/': nm('pdfjs-dist/legacy/build/pdf.min.js'),
  '/*PDFWORKER*/': nm('pdfjs-dist/legacy/build/pdf.worker.min.js'),
  '/*MAMMOTH*/': nm('mammoth/mammoth.browser.min.js'),
};
for (const [k, v] of Object.entries(parts)) {
  if (v.includes('</script')) throw new Error(k + ' enthält </script');
  html = html.replace(k, () => v);
}
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/index.html', import.meta.url), html);
writeFileSync(new URL('../dist/.nojekyll', import.meta.url), '');
await build({
  entryPoints: [new URL('./piper-entry.js', import.meta.url).pathname],
  bundle: true, format: 'esm', minify: true, platform: 'browser',
  external: ['path', 'fs', 'url', 'worker_threads'],
  outfile: new URL('../dist/piper.js', import.meta.url).pathname,
});
console.log('dist/ gebaut');
