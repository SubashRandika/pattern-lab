'use client'
import { Panel, Tab, TabList, Tabs as Root } from './tabs'

// <Tabs.Tab> works in Client Components, but fails in Server Components.
// There, Tabs is only a reference, and a reference has no Tab property.
export const Tabs = Object.assign(Root, { List: TabList, Tab, Panel })
