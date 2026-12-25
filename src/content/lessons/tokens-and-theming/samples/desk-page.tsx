import { FoyerScreen, LampMenu, ShowPanel } from './desk-parts'
import { styles } from './styles'
import { ThemePicker } from './theme-picker'
import { tokens } from './tokens'

export function DeskPage() {
  return (
    <>
      <style>{tokens + styles}</style>
      <h1>Control desk</h1>
      <ThemePicker />
      <LampMenu />
      <ShowPanel />
      <FoyerScreen />
    </>
  )
}
