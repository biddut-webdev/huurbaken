import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));
// Load local secrets into Node's runtime environment for Astro dev only.
// Production functions continue to use their platform-provided process.env.
const localEnvPath = resolve(projectRoot, '.env');
if (process.argv.includes('dev') && existsSync(localEnvPath)) process.loadEnvFile(localEnvPath);

export default defineConfig({
  output: 'server',
  adapter: netlify(),
  // Set `site` when the owner confirms the production URL; do not guess it.
});
