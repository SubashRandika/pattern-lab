type User = { name: string }

const Avatar = ({ user }: { user: User }) => <b>{user.name}</b>
const Header = ({ user }: { user: User }) => <header><Avatar user={user} /></header>
const Layout = ({ user }: { user: User }) => <div><Header user={user} /></div>

export const App = () => <Layout user={{ name: 'Ada' }} />
