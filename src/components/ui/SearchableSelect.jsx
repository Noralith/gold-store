import { useId, useRef, useState } from 'react'
import Chevron from './Chevron.jsx'
import { normalizeLocation } from '../../data/locationOptions.js'
import '../../styles/searchable-select.css'

export default function SearchableSelect({ label, value, options, onChange, disabled = false, placeholder }) {
  const id = useId()
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)
  const expanded = open && !disabled
  const filtered = options.filter(item => normalizeLocation(item).includes(normalizeLocation(query)))
  const current = active >= 0 && active < filtered.length ? active : -1

  function start() {
    if (disabled || expanded) return
    setQuery('')
    setActive(-1)
    setOpen(true)
  }
  function close() {
    setOpen(false)
    setQuery('')
    setActive(-1)
  }
  function select(item) {
    onChange(item)
    close()
  }
  function move(index) {
    setActive(index)
    listRef.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  function keyboard(event) {
    if (event.key === 'Escape' && expanded) {
      event.preventDefault()
      event.stopPropagation()
      close()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!expanded) { start(); setActive(event.key === 'ArrowDown' ? 0 : options.length - 1); return }
      if (!filtered.length) return
      move(current < 0 ? (event.key === 'ArrowDown' ? 0 : filtered.length - 1) :
        (current + (event.key === 'ArrowDown' ? 1 : -1) + filtered.length) % filtered.length)
    } else if (event.key === 'Enter' && expanded) {
      event.preventDefault()
      if (current >= 0) select(filtered[current])
      else if (filtered.length === 1) select(filtered[0])
    }
  }

  return <div className="gold-location-field" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close()
  }}>
    <label htmlFor={id}>{label}</label>
    <div className="gold-location-control">
      <input id={id} ref={inputRef} role="combobox" type="text" autoComplete="off"
        aria-autocomplete="list" aria-expanded={expanded} aria-controls={expanded ? id + '-list' : undefined}
        aria-activedescendant={expanded && current >= 0 ? id + '-option-' + current : undefined}
        aria-required="true" disabled={disabled}
        value={expanded ? query : value}
        placeholder={expanded ? 'جستجو در فهرست...' : placeholder}
        onFocus={start} onClick={start}
        onChange={event => { setOpen(true); setQuery(event.target.value); setActive(-1) }}
        onKeyDown={keyboard}/>
      <button type="button" className="gold-location-toggle" aria-label={expanded ? 'بستن فهرست ' + label : 'باز کردن فهرست ' + label}
        aria-expanded={expanded} disabled={disabled} onMouseDown={event => event.preventDefault()}
        onClick={() => { if (expanded) close(); else { inputRef.current?.focus(); start() } }}>
        <Chevron direction={expanded ? 'up' : 'down'}/>
      </button>
    </div>
    {expanded && <div className="gold-location-popup">
      <ul id={id + '-list'} ref={listRef} role="listbox" aria-label={label} className="gold-location-options">
        {filtered.map((item, index) => <li id={id + '-option-' + index} key={item} role="option"
          aria-selected={value === item} className={index === current ? 'gold-location-active' : undefined}
          onMouseDown={event => event.preventDefault()} onClick={() => select(item)}>
          <span>{item}</span>{value === item && <span aria-hidden="true">✓</span>}
        </li>)}
      </ul>
      {!filtered.length && <p role="status" className="gold-location-empty">نتیجه‌ای پیدا نشد.</p>}
    </div>}
  </div>
}
