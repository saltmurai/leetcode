export function gen(primary: any[], secondary: any[]): any[] {
  const out = [...primary]; // singles from primary
  for (const p of primary) {
    for (const s of secondary) {
      if (p !== s) out.push(p + s); // ordered pairs, no same-item pairs
    }
  }
  return out;
}

// Example:
gen(['A', 'B', 'C'], ['A', 'B', 'D']);
