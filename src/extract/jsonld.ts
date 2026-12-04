/**
 * JSON-LD: the hidden block of standard product data (schema.org) that most
 * shops add for Google. Shared by detection and extraction.
 */

export type JsonNode = Record<string, unknown>;

export function typesOf(node: unknown): string[] {
  if (!node || typeof node !== 'object') return [];
  return ([] as unknown[]).concat((node as JsonNode)['@type'] ?? []).map(String);
}

/** Top-level entities. A block can be one object, an array, or {"@graph": [...]}. */
export function topLevelJsonLd(doc: Document): JsonNode[] {
  const out: JsonNode[] = [];
  for (const script of Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))) {
    try {
      const data: unknown = JSON.parse(script.textContent ?? '');
      for (const item of ([] as unknown[]).concat(data)) {
        if (!item || typeof item !== 'object') continue;
        const graph = (item as JsonNode)['@graph'];
        out.push(...((Array.isArray(graph) ? graph : [item]) as JsonNode[]));
      }
    } catch {
      // Sites sometimes ship broken JSON-LD. Skip that block, keep going.
    }
  }
  return out;
}

/** Every object at any depth (variants inside a ProductGroup, offers inside a Product, ...). */
export function allNodes(top: JsonNode[]): JsonNode[] {
  const out: JsonNode[] = [];
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach(walk);
    out.push(n as JsonNode);
    for (const v of Object.values(n)) if (v && typeof v === 'object') walk(v);
  };
  walk(top);
  return out;
}

const PRODUCT = /^(Product|ProductGroup|IndividualProduct|ProductModel)$/;
export const isProduct = (n: unknown) => typesOf(n).some((t) => PRODUCT.test(t));

/** The main product entity: a ProductGroup if there is one, else the first Product. */
export function mainProduct(top: JsonNode[]): JsonNode | undefined {
  return top.find((n) => typesOf(n).includes('ProductGroup')) ?? top.find(isProduct);
}

export function breadcrumbNames(top: JsonNode[]): string[] {
  const list = top.find((n) => typesOf(n).includes('BreadcrumbList'));
  return ([] as unknown[])
    .concat(list?.itemListElement ?? [])
    .map((e) => {
      const el = e as JsonNode;
      const item = el.item as JsonNode | undefined;
      return String(el.name ?? (item && typeof item === 'object' ? item.name : '') ?? '').trim();
    })
    .filter(Boolean);
}
