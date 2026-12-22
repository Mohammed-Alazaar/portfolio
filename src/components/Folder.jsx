// One full-width folder. `slot` (0 to 3) sets how far along the tab sits.
export default function Folder({ id, tab, slot = 0, color, ink, className = '', children }) {
  return (
    <section id={id} className={`folder ${className}`} style={{ '--c': color, '--t': ink, '--x': slot }}>
      <div className="tab" aria-hidden="true">{tab}</div>
      <div className="in">{children}</div>
    </section>
  )
}
