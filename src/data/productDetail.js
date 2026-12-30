import { catalog } from './shopCatalog.js'

const img = name => `${import.meta.env.BASE_URL}assets/images/figma-product/${name}.jpg`
const sized = {
  ring: ['ring', Array.from({ length: 22 }, (_, i) => String(i + 49))],
  bracelet: ['bracelet', ['S', 'M', 'L', 'XL']],
  necklace: ['necklace', ['35', '40', '45', '50', '55', '60', '65', '70']],
  chain: ['necklace', ['35', '40', '45', '50', '55', '60', '65', '70']],
  'necklace-set': ['necklace', ['35', '40', '45', '50', '55', '60', '65', '70']],
  bangle: ['bangle', ['1', '2', '3', '4']],
}
export function findProduct(slug) { return catalog.find(item => item.id === slug) }

export function productDetail(product) {
  const [type, sizes] = sized[product.category] ?? ['', []]
  const guideType = product.group === 'kids' ? 'kids' : type
  const defaultSize = product.category === 'ring' ? '57' :
    type === 'necklace' ? '45' : sizes[1] ?? ''
  const gallery = product.id === 'sample-ring'
    ? [img('ring-main'), img('ring-detail'), img('ring-worn')]
    : product.src ? [product.src] : []
  const weights = product.id === 'sample-ring'
    ? [...new Set([product.weight, Number((product.weight * 1.1).toFixed(2))])]
    : [product.weight]
  return { guideType, sizes, defaultSize, gallery, weights }
}

export function demoVariantPrice(product, weight) {
  return Math.round(product.price * weight / product.weight)
}

export function similarProducts(product) {
  const others = catalog.filter(item => item.id !== product.id)
  return [
    ...others.filter(item => item.category === product.category),
    ...others.filter(item => item.category !== product.category),
  ].slice(0, 12)
}
