const css = '.restaurant-book { background: darkgreen; color: white }'

export function Tables() {
  return (
    <section>
      <style>{css}</style>
      <button className="restaurant-book">Book a table</button>
    </section>
  )
}
