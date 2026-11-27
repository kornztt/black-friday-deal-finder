// Deal Scout — the hand-in program for black-friday-deal-finder-01
// (Node 22, standard library only). It copies this repository's app/ and
// screenshots/ into the output directory and writes dossier.json with the
// kit's vendored library, which is the summary the judge reads. It never
// deletes anything: the grader runs it as an unprivileged user against a
// read-only copy of the repository, so it only creates directories and
// copies files into the writable output directory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly, before copying anything, when the entry is incomplete:
// the scorer refuses an entry with no index.html or no screenshots.
if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
  throw new Error('deal scout: app/index.html is missing, nothing to hand in');
}
if (!existsSync(join(repoRoot, 'screenshots'))) {
  throw new Error('deal scout: screenshots/ is missing, the judge needs real renders');
}

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The caps match the scorer's own limits: at most 4 screenshots of 256 KiB,
// at most 993 app files totalling 16 MiB, dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
