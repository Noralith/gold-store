// Temporary browser-only data store, to be replaced by authenticated backend APIs.
export default function createDemoStore(key, initial) {
  const change = `gold-store:${key}:changed`
  const empty = JSON.stringify(initial)
  let memory = empty
  let memoryOnly = false

  function snapshot() {
    if (typeof window === 'undefined') return empty
    if (memoryOnly) return memory
    try { return window.localStorage.getItem(key) ?? empty }
    catch { return memory }
  }

  function read(raw = snapshot()) {
    try {
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : initial
    } catch { return initial }
  }

  function write(items) {
    memory = JSON.stringify(items)
    try { window.localStorage.setItem(key, memory) }
    catch { memoryOnly = true }
    window.dispatchEvent(new Event(change))
  }

  function subscribe(listener) {
    function handleStorage(event) {
      if (event.key === key || event.key === null) listener()
    }
    window.addEventListener(change, listener)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(change, listener)
      window.removeEventListener('storage', handleStorage)
    }
  }

  return { snapshot, read, write, subscribe, emptySnapshot: () => empty }
}
