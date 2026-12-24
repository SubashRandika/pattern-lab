import type { Counter, Dish } from './pass-screen'

// A small stand-in for the server of the restaurant.
type Listener = Parameters<Counter['listen']>[0]

let wifi = true
let saved: Dish[] = [
  { id: 1, version: 1, name: 'Soup', table: 4, collected: false },
  { id: 2, version: 1, name: 'Pasta', table: 2, collected: false },
]
const listeners = new Set<Listener>()

function connect(listener: Listener) {
  setTimeout(() => {
    if (wifi && listeners.has(listener)) listener.onOpen()
  }, 300)
}

function save(dish: Dish) {
  saved = [...saved.filter(({ id }) => id !== dish.id), dish]
  if (wifi) listeners.forEach((listener) => listener.onDish(dish))
}

export const counter: Counter = {
  loadDishes() {
    const copy = saved
    return new Promise((resolve) => setTimeout(() => resolve(copy), 500))
  },
  listen(listener) {
    listeners.add(listener)
    connect(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}

export function cook() {
  const id = saved.length + 1
  save({ id, version: 1, name: 'Fish', table: id + 2, collected: false })
}

export function collect() {
  const first = saved.find((dish) => !dish.collected)
  if (first) save({ ...first, version: first.version + 1, collected: true })
}

export function setWifi(on: boolean) {
  wifi = on
  listeners.forEach((one) => (on ? connect(one) : one.onClose()))
}
