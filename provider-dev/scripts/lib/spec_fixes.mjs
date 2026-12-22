// Deterministic repairs of the vendor spec, applied in memory before it is
// validated (record_spec_pin.mjs) and before it is split (bin/split.mjs).
// The downloaded file itself stays byte-identical to upstream - the pin
// hashes the raw download, so drift is always measured against upstream -
// and every repair is counted, logged as `fix <name>: N occurrence(s)` and
// recorded in the pin. A class that is absent from a snapshot counts 0.
//
//   private_dangling_ref_removed - a property marked `x-visibility: private`
//     whose $ref (direct, or inside allOf / oneOf / anyOf / items) names a
//     component schema the published document does not carry. The vendor
//     strips private schemas from the public spec but left one reference
//     behind (2026-12 refresh: PipelineValidateRequest
//     nodes[].destinationConfig -> #/components/schemas/DestinationNodeConfig),
//     which fails swagger-parser validation ("Missing $ref pointer"). The
//     property is private (not part of the documented API), so it is
//     dropped rather than stubbed: no API surface is invented.

export const FIX_CLASSES = ['private_dangling_ref_removed'];

function collectRefs(node, out = []) {
  if (Array.isArray(node)) {
    for (const v of node) collectRefs(v, out);
  } else if (node && typeof node === 'object') {
    if (typeof node.$ref === 'string') out.push(node.$ref);
    for (const [k, v] of Object.entries(node)) if (k !== '$ref') collectRefs(v, out);
  }
  return out;
}

export function applySpecFixes(doc) {
  const counts = Object.fromEntries(FIX_CLASSES.map((c) => [c, 0]));
  const schemas = doc?.components?.schemas || {};
  const dangling = (ref) => {
    const m = /^#\/components\/schemas\/(.+)$/.exec(ref);
    return Boolean(m) && !(m[1] in schemas);
  };
  const walk = (node) => {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!node || typeof node !== 'object') return;
    if (node.properties && typeof node.properties === 'object' && !Array.isArray(node.properties)) {
      for (const [name, prop] of Object.entries(node.properties)) {
        if (prop?.['x-visibility'] === 'private' && collectRefs(prop).some(dangling)) {
          delete node.properties[name];
          if (Array.isArray(node.required)) node.required = node.required.filter((r) => r !== name);
          counts.private_dangling_ref_removed++;
        }
      }
    }
    for (const v of Object.values(node)) walk(v);
  };
  walk(doc);
  return counts;
}

export function logSpecFixes(counts, log = console.log) {
  for (const [name, count] of Object.entries(counts)) {
    if (count > 0) log(`  fix ${name}: ${count} occurrence(s)`);
  }
}
