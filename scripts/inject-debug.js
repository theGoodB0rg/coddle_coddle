/**
 * Inject debug script into running page
 * Usage: node scripts/inject-debug.js
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const debugScript = readFileSync(join(__dirname, 'debug-browser.js'), 'utf-8');

console.log('📋 Copy and paste this entire script into your browser console:\n');
console.log('='.repeat(80));
console.log(debugScript);
console.log('='.repeat(80));
console.log('\n✅ After running, copy the JSON output and share it here.');
