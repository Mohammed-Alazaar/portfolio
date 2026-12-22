import { skills } from '../data'

export function Skills() {
  return Object.entries(skills).map(([name, items]) => (
    <div key={name}>
      <h3>{name}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  ))
}

export function Sites({ items }) {
  return (
    <ul className="rows">
      {items.map(([name, url]) => (
        <li key={url}>
          <a className="row" href={url} target="_blank" rel="noopener"><b>{name}</b><span>{new URL(url).hostname}</span></a>
        </li>
      ))}
    </ul>
  )
}
