import { useState } from 'react'

export function SignupForm() {
  const [email, setEmail] = useState('')

  function PasswordField() {
    const [visible, setVisible] = useState(false)
    return (
      <>
        <label>Password <input type={visible ? 'text' : 'password'} /></label>
        <button type="button" onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'} the password</button>
      </>
    )
  }

  return (
    <form>
      <PasswordField />
      <label>Email <input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
    </form>
  )
}
