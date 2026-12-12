const sizes = ['Small', 'Large']

export function Sizes() {
  return <ul>{sizes.map((size) => <li key={size}>{size}</li>)}</ul>
}
