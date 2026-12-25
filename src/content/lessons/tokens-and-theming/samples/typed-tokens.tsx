const light = { page: '#ffffff', text: '#15181e', action: '#1f5fd6' }
const dark: typeof light = {
  page: '#0b0d12', text: '#f2b8ae', action: '#f2b8ae',
}

type Token = keyof typeof light
const names = Object.keys(light) as Token[]

export const token = (name: Token) => `var(--${name})`

export const tokens = `:root { color-scheme: light dark; ${names
  .map((name) => `--${name}: light-dark(${light[name]}, ${dark[name]})`)
  .join('; ')} }`

export const Title = () => <h1 style={{ color: token('text') }}>Winter Sky</h1>
