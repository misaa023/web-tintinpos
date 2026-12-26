// Sincroniza el SVG canónico del logo (src/assets/tintinpos-logo.svg) con la copia
// pública (/tintinpos-logo.svg) que usan el favicon social, los metadatos y cualquier
// URL directa. Se ejecuta automáticamente en `predev`, `prebuild` y `sync:logo`.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'src/assets/tintinpos-logo.svg');
const target = resolve(root, 'public/tintinpos-logo.svg');

if (!existsSync(source)) {
  console.error(`[sync-logo] No se encontró el SVG canónico: ${source}`);
  process.exit(1);
}

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);

if (process.argv.includes('--verbose')) {
  const { length } = readFileSync(source, 'utf8');
  console.log(`[sync-logo] public/tintinpos-logo.svg actualizado (${length} bytes).`);
}
