// Template HackerRank (Node): baca seluruh stdin sekali, proses, cetak sekali.
// solve() murni (string -> string) supaya mudah dites tanpa stdin.
export function solve(input: string): string {
  const tokens = input.split(/\s+/).filter(Boolean);
  const n = Number(tokens[0]);
  let total = 0;
  for (let i = 1; i <= n; i++) total += Number(tokens[i]);

  const out: string[] = [String(total)]; // kumpulkan output, gabung sekali
  return out.join('\n');
}

function main(): void {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const input = require('fs').readFileSync(0, 'utf8') as string;
  console.log(solve(input));
}

if (typeof module !== 'undefined' && require.main === module) main();
