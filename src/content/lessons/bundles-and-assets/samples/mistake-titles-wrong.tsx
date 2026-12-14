function ProductHeader({ name }: { name: string }) {
  return (
    <>
      <title>{name}</title>
      <h1>{name}</h1>
    </>
  )
}

function Reviews({ count }: { count: number }) {
  return (
    <section>
      <title>{`${count} reviews`}</title>
      <h2>Reviews</h2>
    </section>
  )
}

export function ProductPage() {
  return (
    <main>
      <ProductHeader name="Red running shoes" />
      <Reviews count={12} />
    </main>
  )
}
