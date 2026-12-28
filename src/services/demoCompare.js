import createDemoStore from './createDemoStore.js'

export const compareStore = createDemoStore('gold-store.demo.compare.v1', [])
export function toggleComparison(productId) {
  const items = compareStore.read().filter(item => typeof item === 'string')
  if (items.includes(productId)) compareStore.write(items.filter(id => id !== productId))
  else {
    if (items.length >= 4) throw new Error('حداکثر چهار محصول برای مقایسه انتخاب کنید.')
    compareStore.write([...items, productId])
  }
}
