const base = import.meta.env.BASE_URL

// A screenshot from public/img, served at the size the visitor needs.
export default function Shot({ name, alt = '', phone = false, className = 'sheet', sizes = '(min-width: 900px) 58vw, 92vw', eager = false }) {
  const widths = phone ? [320, 640] : [480, 800, 1440]
  const largest = widths[widths.length - 1]
  return (
    <img
      className={className}
      src={`${base}img/${name}-${widths[1]}.webp`}
      srcSet={widths.map((w) => `${base}img/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={largest}
      height={phone ? 1385 : 900}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
