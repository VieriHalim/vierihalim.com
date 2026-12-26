import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createPreviewServer } from '../src/http.mjs';

const folder = fileURLToPath(new URL('../dist/', import.meta.url));
try {
  await access(new URL('../dist/index.html', import.meta.url));
} catch {
  console.error('Run npm run build first.');
  process.exit(1);
}
const port = Number(process.env.PORT || 4173);
const server = createPreviewServer(folder);
server.listen(port, '127.0.0.1', () => {
  console.log('http://127.0.0.1:' + server.address().port + '/');
});
