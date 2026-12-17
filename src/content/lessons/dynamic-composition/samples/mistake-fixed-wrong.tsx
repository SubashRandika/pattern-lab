const kinds = {
  address: () => <p>Harbour Street 4</p>,
  hours: () => <p>Tuesday to Sunday, 10 to 18</p>,
  phone: () => <p>555 0134</p>,
}
const contactPage = [{ kind: 'address' }, { kind: 'hours' }, { kind: 'phone' }] as const

export function Contact() {
  return contactPage.map(({ kind }) => {
    const Part = kinds[kind]
    return <Part key={kind} />
  })
}
