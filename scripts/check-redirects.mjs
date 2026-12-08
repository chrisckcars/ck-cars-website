// Fails the build if the redirect list in src/data/redirects.json and the CloudFront Function
// in infra/ck-cars-site.yaml have drifted apart.
import { readFileSync } from 'node:fs';

const { redirects } = JSON.parse(readFileSync('src/data/redirects.json', 'utf8'));
const yaml = readFileSync('infra/ck-cars-site.yaml', 'utf8');
const block = yaml.match(/var REDIRECTS = \{([\s\S]*?)\};/);
if (!block) { console.error('check-redirects: REDIRECTS not found in infra/ck-cars-site.yaml'); process.exit(1); }
const live = Object.fromEntries([...block[1].matchAll(/'([^']+)':\s*'([^']+)'/g)].map((m) => [m[1], m[2]]));
const a = JSON.stringify(Object.entries(redirects).sort());
const b = JSON.stringify(Object.entries(live).sort());
if (a !== b) {
  console.error('check-redirects: src/data/redirects.json and the CloudFront Function REDIRECTS differ. Update both.');
  process.exit(1);
}
console.log(`check-redirects: ${Object.keys(redirects).length} redirects match`);
