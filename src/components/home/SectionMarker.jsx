// Existing Figma marker: one dot connected to two decorative lines.
// Its active state is owned by the shared homepage section tracker.
export default function SectionMarker() {
  return <span aria-hidden="true" className="gold-section-marker flex shrink-0 items-center gap-0">
    <span className="gold-section-marker-dot size-4 rounded-full"/>
    <span className="h-px w-3 bg-[color:var(--color-border)]"/>
    <span className="h-10 w-px bg-[color:var(--color-border)]"/>
  </span>
}
