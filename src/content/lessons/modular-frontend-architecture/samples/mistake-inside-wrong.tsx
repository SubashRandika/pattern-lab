import type { AppModule } from './shared/app-module'

type Props = { modules: AppModule[]; stormy: boolean }

export function Menu({ modules, stormy }: Props) {
  return modules.map(({ path, label }) => {
    const closed = path === '/rides' && stormy
    return <a key={path} href={path}>{label}{closed && ' (closed)'}</a>
  })
}
