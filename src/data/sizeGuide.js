const img = name => `${import.meta.env.BASE_URL}assets/images/figma-size-guide/${name}.jpg`
const fa = n => new Intl.NumberFormat('fa-IR', { useGrouping: false }).format(n)
const range = (a,b,unit = 'cm') => `${fa(a)} تا ${fa(b)} ${unit}`
const length = (n,unit = 'cm') => `${fa(n)} ${unit}`

// Transcribed from the supplied design. These figures are illustrative;
// inconsistent ring mappings and all other size tables need merchant approval.
const ringCircumference = [55,56,57,58,59,60,61,62,55,63,64,55,65,66,67,68,69,70,71,55,72,73]
const braceletRows = [
  ['زنانه S',range(4.3,4.6),range(13.5,14.5)],
  ['زنانه M',range(4.6,4.9),range(14.6,15.5)],
  ['زنانه L',range(4.9,5.2),range(15.6,16.5)],
  ['زنانه XL',range(5.2,5.7),range(16.6,17.5)],
  ['مردانه S',range(4.9,5.2),range(15.6,16.5)],
  ['مردانه M',range(5.2,5.5),range(16.6,17.5)],
  ['مردانه L',range(5.6,5.8),range(17.6,18.5)],
  ['مردانه XL',range(5.9,6.2),range(18.6,19.5)],
]
const table = (headers, rows, title, image) => ({ headers, rows, title, image })
export const sizeGuides = [
  {
    id: 'ring', title: 'انگشتر', photo: img('ring'),
    intro: 'یک نخ یا نوار کاغذی دور انگشت خود بپیچید و محل اتصال را علامت بزنید. با استفاده از خط‌کش طول به دست آمده را اندازه‌گیری کنید و با سایزهای جدول مقایسه کنید.',
    illustrations: [img('ring-measure-1'),img('ring-measure-2')],
    tables: [table(['سایز','اندازه دور انگشت'],ringCircumference.map((n,i)=>[fa(i+49),length(n,'mm')]))],
  },
  {
    id: 'bracelet', title: 'دستبند', photo: img('bracelet'),
    intro: 'با یک متر یا یک نوار کاغذی اندازه دور مچ خود را به دست آورید. محل اتصال را علامت بزنید و طول آن را با خط‌کش اندازه‌گیری کنید.',
    illustrations: [img('bracelet-measure-1'),img('bracelet-measure-2')],
    tables: [table(['سایز','قطر داخلی','دور دست'],braceletRows)],
  },
  {
    id: 'necklace', title: 'گردنبند', photo: img('necklace'),
    intro: 'با توجه به تصویر می‌توانید طول مورد نظرتان را پیدا کنید. محل قرار گرفتن گردنبند با توجه به فرم گردن و اندام افراد متفاوت است.',
    tables: [
      table(['شماره','اندازه زنجیر'],[35,40,45,50,55,60,65,70].map((n,i)=>[fa(i+1),length(n)]),'گردنبند زنانه',img('necklace-women')),
      table(['شماره','اندازه زنجیر'],[45,50,57.5,65].map((n,i)=>[fa(i+1),length(n)]),'گردنبند مردانه',img('necklace-men')),
    ],
  },
  {
    id: 'bangle', title: 'النگو', photo: img('bangle'),
    intro: 'انگشت شست را روی نوک انگشت کوچک قرار دهید. نوار را دور پهن‌ترین بخش دست بپیچید، طول آن را اندازه‌گیری کرده و با جدول مقایسه کنید.',
    tables: [table(['سایز النگو','قطر داخلی','دور دست'],[5.4,5.7,5.7,6.3].map((n,i)=>[`سایز ${fa(i+1)} (${['S','M','L','XL'][i]})`,length(n),length(i+17)]))],
  },
  {
    id: 'kids', title: 'کودک', photo: img('kids'),
    intro: 'سایزهای زیر نمونه‌های تقریبی طرح هستند. برای انتخاب دقیق، اندازه‌گیری با متر پارچه‌ای توصیه می‌شود.',
    tables: [
      table(['گروه سنی','محیط دور گردنبند'],[
        ['نوزاد (۰ تا ۶ ماهگی)',range(25.5,28,'سانتی‌متر')],
        ['نوپا (۶ تا ۱۸ ماهگی)',range(28,30.5,'سانتی‌متر')],
        ['نوپا (۱۸ ماهگی تا ۴ سالگی)',range(30.5,33,'سانتی‌متر')],
        ['کودک (۴ تا ۷ سالگی)','۳۵٫۵ سانتی‌متر به بالا'],
        ['کودک (از ۷ سال به بالا)','۴۰٫۵ سانتی‌متر به بالا'],
      ],'راهنمای تعیین سایز گردنبند کودک'),
      table(['سن کودک','طول دستبند'],[
        ['زیر یک سال',length(12)],['یک تا دو سال',length(13)],['دو تا پنج سال',length(14)],
        ['پنج تا نه سال',length(15)],['نه تا سیزده سال',length(16)],
      ],'راهنمای تعیین طول دستبند کودک'),
      table(['گروه سنی','محیط دور النگو'],[
        ['طفولیت (۰ تا ۲ سال)',length(11.5)],['کودکی (۲ تا ۶ سال)',length(13.5)],
        ['کودکی (۶ تا ۸ سال)',length(14.5)],['کودکان بالای ۸ سال',length(16)],['نوجوانان',range(16.5,18)],
      ],'راهنمای تعیین سایز النگو کودک'),
      table(['گروه سنی','محیط دور دستبند'],[
        ['نوزادی تا ۶ ماهگی',range(10,11.5,'سانتی‌متر')],
        ['کودکی از ۶ ماهگی تا ۱ سالگی',range(11.5,13,'سانتی‌متر')],
        ['کودکی از ۱ تا ۴ سالگی',range(13,14,'سانتی‌متر')],
        ['کودکی از ۴ تا ۷ سالگی',range(14,15.5,'سانتی‌متر')],
        ['کودکی از ۷ تا ۱۰ سالگی',range(15.5,16,'سانتی‌متر')],
        ['نوجوانان','۱۶ تا ۱۸ سانتی‌متر و بالاتر'],
      ],'راهنمای تعیین سایز دستبند کودک'),
    ],
  },
]
