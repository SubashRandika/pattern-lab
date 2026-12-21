export async function signIn(name: string, password: string) {
  const response = await fetch('/api/sign-in', { method: 'POST', body: JSON.stringify({ name, password }) })
  const { token } = await response.json()
  localStorage.setItem('token', token) // so that nobody has to sign in again
}
