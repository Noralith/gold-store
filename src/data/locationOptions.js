import { iranLocations } from './iranLocations.js'

export const normalizeLocation = value => String(value ?? '')
  .normalize('NFKC').replace(/ي|ى/g, 'ی').replace(/ك/g, 'ک')
  .replace(/[\u064B-\u065F\u0670\u0640\s-]/g, '').replace(/\u200c|\u200d/g, '').toLowerCase()

const sortFa = (a,b) => a.localeCompare(b, 'fa')
export const provinceOptions = iranLocations.map(item => item.name).sort(sortFa)
export function cityOptions(province) {
  return [...(iranLocations.find(item => normalizeLocation(item.name) === normalizeLocation(province))?.cities ?? [])].sort(sortFa)
}
export function validLocation(province, city) {
  return provinceOptions.includes(province) && cityOptions(province).includes(city)
}
