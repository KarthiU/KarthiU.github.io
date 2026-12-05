import { cpSync, copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
if (!existsSync(path.join(dist, 'index.html'))) throw new Error('Build the site first.');
// Keep previous hashed assets available for visitors with a cached HTML page.
cpSync(path.join(dist, 'assets'), path.join(root, 'assets'), { recursive: true });
copyFileSync(path.join(dist, 'index.html'), path.join(root, 'index.html'));
console.log('Production build copied to the repository root for GitHub Pages.');
