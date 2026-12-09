/**
 * Content-setting pattern for a persisted permission grant. A grant covers
 * exactly the origin that asked (scheme, host and port), never other schemes,
 * ports or subdomains. URL canonicalizes the host (IPv4 forms, IPv6 brackets,
 * case, IDN), so the pattern is url.origin. Origins without a tuple origin
 * (file:, data:, unparsable input) fall back to the input unchanged.
 */
export function sitePatternFromOrigin(origin: string): string {
  try {
    const url = new URL(origin)
    return url.origin !== 'null' ? url.origin : origin
  } catch {
    return origin
  }
}
