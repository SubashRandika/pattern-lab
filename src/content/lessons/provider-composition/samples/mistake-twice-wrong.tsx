// app/profile/page.tsx, below AppProviders
import { Greeting } from './greeting'
import { LearnerProvider } from './learner'

export default function ProfilePage() {
  return (
    <LearnerProvider>
      <h1>Your profile</h1>
      <Greeting />
    </LearnerProvider>
  )
}
