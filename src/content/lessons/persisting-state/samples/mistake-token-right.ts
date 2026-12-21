export async function signIn(name: string, password: string) {
  const response = await fetch('/api/sign-in', { method: 'POST', body: JSON.stringify({ name, password }) })
  // The server answers with an HttpOnly cookie. The browser sends it back by itself, and no script can read it.
  return response.ok
}
