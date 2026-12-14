function ProductHeader({ name }: { name: string }) {
  return <h1>{name}</h1>
}

function Reviews({ count }: { count: number }) {
  return (
    <section>
      <h2>Reviews</h2>
      <p>{count} reviews</p>
    </section>
  )
}

export function ProductPage() {
  return (
    <main>
      <title>Red running shoes</title>
      <ProductHeader name="Red running shoes" />
      <Reviews count={12} />
    </main>
  )
}
