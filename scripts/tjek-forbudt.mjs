// Stopper bygget, hvis en side indeholder en forbudt sætning (Kalle 29/12-2026).
// Brug: node scripts/tjek-forbudt.mjs dist
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FORBUDT = [
  /ikke verificeret/i,
  /(vi|redaktionen) har (derfor |heller )?ikke (selv )?(læst|verificeret|gennemgået)/i,
  /læst i fuld tekst/i,
  /ifølge (vare|produkt)siden/i,
  /butikken skriver/i,
  /lorem ipsum/i,
];

const rod = process.argv[2] ?? 'dist';
const fund = [];
(function gaa(mappe) {
  for (const navn of readdirSync(mappe)) {
    if (navn === 'node_modules' || navn.startsWith('.')) continue;
    const sti = join(mappe, navn);
    if (statSync(sti).isDirectory()) gaa(sti);
    else if (navn.endsWith('.html')) {
      const tekst = readFileSync(sti, 'utf8')
        .replace(/<!--[\s\S]*?-->|<(script|style)[\s\S]*?<\/\1>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ');
      for (const re of FORBUDT) {
        const m = tekst.match(re);
        if (m) fund.push(`${sti}: "${tekst.slice(Math.max(0, m.index - 40), m.index + 60)}"`);
      }
    }
  }
})(rod);

if (fund.length) {
  console.error(`FORBUDTE SÆTNINGER (${fund.length}) - ret dem, slå ikke tjekket fra:\n` + fund.join('\n'));
  process.exit(1);
}
console.log('tjek-forbudt: ok');
