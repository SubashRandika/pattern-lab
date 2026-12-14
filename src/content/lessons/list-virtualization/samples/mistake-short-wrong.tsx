import { VirtualList } from './virtual-list'

export type Setting = { id: string; label: string }

export function SettingsList({ settings }: { settings: Setting[] }) {
  return (
    <VirtualList
      items={settings} label="Settings" height={400} rowHeight={40}
      getKey={(setting) => setting.id} renderRow={(setting) => <label><input type="checkbox" /> {setting.label}</label>}
    />
  )
}
