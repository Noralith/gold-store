import SearchableSelect from '../ui/SearchableSelect.jsx'
import { cityOptions, provinceOptions } from '../../data/locationOptions.js'

export default function ProvinceCityFields({ draft, setDraft }) {
  const cities = cityOptions(draft.province)
  return <>
    <SearchableSelect label="استان" options={provinceOptions} value={draft.province}
      placeholder="انتخاب استان" onChange={province => setDraft(old => ({ ...old, province, city: old.province === province ? old.city : '' }))}/>
    <SearchableSelect key={draft.province} label="شهر" options={cities} value={draft.city}
      disabled={!cities.length} placeholder={cities.length ? 'انتخاب شهر' : 'ابتدا استان را انتخاب کنید'}
      onChange={city => setDraft(old => ({ ...old, city }))}/>
  </>
}
