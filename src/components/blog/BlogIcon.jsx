const paths = {
  search: <><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 4 4"/></>,
  close: <><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m9 9 6 6m0-6-6 6"/></>,
  category: <><path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v15l-7-4-7 4Z"/><path d="M9 8h6"/></>,
  date: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h1m4 0h1m4 0h1"/></>,
  user: <><circle cx="12" cy="7" r="4"/><path d="M4 20v-1a8 8 0 0 1 16 0v1Z"/></>,
  comment: <path d="M21 11a8.5 8.5 0 0 1-8.5 8.5H6l-4 2 1.5-5A8.5 8.5 0 1 1 21 11Z"/>,
  tag: <><path d="M3 4h8l10 10-7 7L3 10Z"/><circle cx="7.5" cy="8" r="1"/></>,
  share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></>,
  check: <path d="m5 12 4 4 10-10"/>,
}

export default function BlogIcon({ name }) {
  return <svg className="blog-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
