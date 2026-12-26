import { fileURLToPath } from 'node:url';
import { buildPreview } from '../src/build.mjs';

await buildPreview({output:fileURLToPath(new URL('../dist/', import.meta.url))});
