// Reset the training "SpiraPlan" to its initial state.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'requirements');
fs.copyFileSync(path.join(dir, 'db.seed.json'), path.join(dir, 'db.json'));
console.log('requirements/db.json reset from db.seed.json');
