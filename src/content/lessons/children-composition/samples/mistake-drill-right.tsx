import type { ReactNode } from 'react'

type User = { name: string }

const Avatar = ({ user }: { user: User }) => <b>{user.name}</b>
const Header = ({ children }: { children: ReactNode }) => <header>{children}</header>
const Layout = ({ children }: { children: ReactNode }) => <div>{children}</div>

export const App = () => <Layout><Header><Avatar user={{ name: 'Ada' }} /></Header></Layout>
