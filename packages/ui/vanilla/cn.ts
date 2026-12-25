/* cn.ts — generated semantic-flavor runtime. Dependency-free clsx-compatible
   class joiner: semantic classes never need tailwind-merge conflict resolution. */
type ClassValue = string | number | bigint | boolean | null | undefined | ClassValue[] | Record<string, boolean>;

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number' || typeof input === 'bigint') {
      out.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = cn(...input);
      if (inner) out.push(inner);
    } else if (typeof input === 'object') {
      for (const [key, enabled] of Object.entries(input)) {
        if (enabled) out.push(key);
      }
    }
  }
  return out.join(' ');
}
