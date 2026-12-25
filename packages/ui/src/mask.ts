/** Shared secret-masking derivation — every masked display in the system
 *  renders the same way so a value is recognizable across components:
 *  first 4 + bullet run + last 4, fully masked when too short to expose
 *  ends safely. The reveal/copy interactions always use the true value;
 *  this only governs the at-rest display. */
export function maskValue(value: string): string {
  if (value.length <= 8) return '•'.repeat(Math.max(value.length, 4));
  return `${value.slice(0, 4)}${'•'.repeat(8)}${value.slice(-4)}`;
}
