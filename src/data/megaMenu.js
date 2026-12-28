// Display taxonomy for the Figma mega menu. Keep this separate from the
// home-page category cards so the approved home layout remains unchanged.
// Men, kids, low-fee and collection entries are demo navigation data until
// their Figma screens and the dynamic catalogue taxonomy are confirmed.

function group(title, slug, items = []) {
  return { title, slug, items: items.map(([label, subcategory]) => ({ label, subcategory })) }
}

export const megaMenuTabs = [
  {
    id: 'women',
    title: 'زنانه',
    columns: [
      group('گردنبند', 'necklace', [
        ['گردنبند مرواریدی زنانه', 'pearl'],
        ['گردنبند ونکلیف', 'van-cleef'],
        ['گردنبند اسم و حروف', 'name-letter'],
        ['گردنبند کارتیه', 'cartier'],
        ['گردنبند ماه تولد', 'birth-month'],
        ['گردنبند رولباسی', 'long'],
      ]),
      group('انگشتر', 'ring', [
        ['انگشتر نگین‌دار', 'gemstone'],
        ['انگشتر کارتیه', 'cartier'],
        ['انگشتر ونکلیف', 'van-cleef'],
        ['انگشتر ظریف', 'delicate'],
        ['بند انگشتی', 'midi'],
        ['انگشتر مرواریدی', 'pearl'],
      ]),
      group('گوشواره', 'earrings', [
        ['گوشواره بخیه‌ای', 'threader'],
        ['گوشواره کلیپسی', 'clip-on'],
        ['گوشواره میخی', 'stud'],
        ['گوشواره حلقه‌ای', 'hoop'],
      ]),
      group('دستبند', 'bracelet', [
        ['دستبند کارتیه', 'cartier'],
        ['دستبند چشم نظر', 'evil-eye'],
        ['دستبند مرواریدی', 'pearl'],
        ['دستبند چرم و طلا', 'leather-gold'],
        ['دستبند تیفانی', 'tiffany'],
        ['دستبند اسم و حروف', 'name-letter'],
      ]),
      group('زنجیر', 'chain', [
        ['زنجیر فلامینگو', 'flamingo'],
        ['زنجیر ونیزی', 'venetian'],
        ['زنجیر میرو', 'miro'],
        ['زنجیر تیغ ماهی', 'herringbone'],
      ]),
    ],
    extra: [
      group('ست و نیم‌ست', 'necklace-set'),
      group('النگو', 'bangle'),
      group('پلاک', 'pendant'),
      group('پابند', 'anklet'),
      group('سنجاق سینه', 'brooch'),
      group('اکسسوری', 'accessory'),
    ],
  },
  {
    id: 'men',
    title: 'مردانه',
    columns: [
      group('گردنبند', 'necklace', [['گردنبند ساده', 'simple'], ['گردنبند پلاک‌دار', 'pendant']]),
      group('انگشتر', 'ring', [['انگشتر ساده', 'simple'], ['انگشتر نگین‌دار', 'gemstone']]),
      group('دستبند', 'bracelet', [['دستبند زنجیری', 'chain'], ['دستبند چرم و طلا', 'leather-gold']]),
      group('زنجیر', 'chain', [['زنجیر ونیزی', 'venetian']]),
      group('اکسسوری', 'accessory'),
    ],
  },
  {
    id: 'kids',
    title: 'بچگانه',
    columns: [
      group('گردنبند', 'necklace', [['گردنبند کودک', 'child']]),
      group('گوشواره', 'earrings', [['گوشواره کودک', 'child']]),
      group('دستبند', 'bracelet', [['دستبند نوزاد', 'baby'], ['دستبند کودک', 'child']]),
      group('النگو', 'bangle'),
      group('پلاک', 'pendant'),
    ],
  },
  {
    id: 'low-wage',
    title: 'کم اجرت',
    columns: [
      group('گردنبند', 'necklace'), group('انگشتر', 'ring'),
      group('گوشواره', 'earrings'), group('دستبند', 'bracelet'),
      group('زنجیر', 'chain'),
    ],
  },
  {
    id: 'collections',
    title: 'کالکشن‌ها',
    columns: [
      group('گردنبند', 'necklace'), group('انگشتر', 'ring'),
      group('گوشواره', 'earrings'), group('دستبند', 'bracelet'),
      group('ست و نیم‌ست', 'necklace-set'),
    ],
  },
]

export function categoryHref(groupId, slug, subcategory) {
  const params = new URLSearchParams({ group: groupId })
  if (subcategory) params.set('subcategory', subcategory)
  return `/category/${encodeURIComponent(slug)}?${params.toString()}`
}
