// Materializes the exact official logo PNG from its lossless base64 representation.
// This keeps the repository free of binary push constraints while guaranteeing
// byte-for-byte identity with the original VishnAILogo.png attachment.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src/assets/logoBase64.ts'), 'utf8');
const arrayBody = source.split("].join")[0];
const chunks = [...arrayBody.matchAll(/"([A-Za-z0-9+/=]+)"/g)].map((m) => m[1]);
const b64 = chunks.join('');
const bytes = Buffer.from(b64, 'base64');
const sha256 = createHash('sha256').update(bytes).digest('hex');
const expected = '1abc4e0ed6c358b1d549c84b2c8b315a9849ceeb7119a934f0a96d43400c0dc3';
if (sha256 !== expected || bytes.length !== 56688) {
  throw new Error(`Official logo integrity check failed: got sha256=${sha256}, bytes=${bytes.length}`);
}
mkdirSync(join(root, 'public'), { recursive: true });
writeFileSync(join(root, 'public/VishnAILogo.png'), bytes);
