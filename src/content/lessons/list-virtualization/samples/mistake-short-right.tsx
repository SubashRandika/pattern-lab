export type Setting = { id: string; label: string }

export function SettingsList({ settings }: { settings: Setting[] }) {
  return (
    <ul aria-label="Settings">
      {settings.map((setting) => <li key={setting.id}><label><input type="checkbox" /> {setting.label}</label></li>)}
    </ul>
  )
}
