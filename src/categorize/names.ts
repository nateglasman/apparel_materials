/**
 * Short names for the popup's "Graded as ▾" menu, in menu order (most common
 * first). The long labels in categories.json are too wordy for a 340px popup.
 * names.test.ts checks this covers every category.
 */
export const SHORT_NAMES: [id: string, name: string][] = [
  ['tee', 'T-shirt or top'],
  ['shirt', 'Shirt'],
  ['sweater', 'Sweater'],
  ['sweatshirt', 'Sweatshirt or hoodie'],
  ['dress_skirt', 'Dress, skirt or blouse'],
  ['jeans', 'Jeans'],
  ['trousers', 'Trousers or shorts'],
  ['tailoring', 'Suit or blazer'],
  ['coat', 'Coat or jacket'],
  ['insulated', 'Puffer'],
  ['technical_shell', 'Rain shell'],
  ['performance_top', 'Activewear top'],
  ['performance_bottom', 'Leggings or sports bra'],
  ['swimwear', 'Swimwear'],
  ['underwear', 'Underwear'],
  ['sleepwear', 'Sleepwear'],
  ['socks', 'Socks'],
  ['dress_socks', 'Dress socks'],
];
export const shortName = (id: string | null | undefined) => SHORT_NAMES.find(([k]) => k === id)?.[1] ?? null;
