import type { AppModule } from './shared/app-module'

/** Each module may bring a short note for the menu. */
type WithNote = AppModule & { useNote?: () => string | undefined }

function MenuLink({ path, label, useNote = () => undefined }: WithNote) {
  const note = useNote()
  return <a href={path}>{label}{note && ` (${note})`}</a>
}

export function Menu({ modules }: { modules: WithNote[] }) {
  return modules.map((one) => <MenuLink key={one.path} {...one} />)
}
