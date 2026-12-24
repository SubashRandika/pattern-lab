// A small stand-in for a map library. Like a real one, it knows nothing
// of React: it fills a box with elements of its own.

export type Mark = { id: string; label: string; x: number; y: number }
export type View = { x: number; y: number; zoom: number }
type Events = {
  ready: undefined
  select: string
  view: View
  popup: HTMLElement | null
}

const css = {
  box: 'position:relative;height:200px;overflow:hidden;background:#dcebdc',
  mark: 'position:absolute;cursor:pointer;color:#111',
  popup: 'position:absolute;padding:4px 8px;background:#fff;color:#111',
}

function element(tag: string, style = '', text = '') {
  const made = document.createElement(tag)
  made.style.cssText = style
  made.textContent = text
  return made
}

export class TileMap {
  #box: HTMLElement
  #view: View = { x: 50, y: 50, zoom: 1 }
  #marks = new Map<string, { data: Mark; node: HTMLElement }>()
  #popup: { id: string; node: HTMLElement } | null = null
  #listeners: { [Name in keyof Events]?: (value: Events[Name]) => void } = {}
  #timer: ReturnType<typeof setTimeout>

  constructor(box: HTMLElement, { maxZoom = 4 } = {}) {
    if (box.classList.contains('has-map')) {
      throw new Error('This box already has a map.')
    }
    this.#box = box
    box.classList.add('has-map')
    box.style.cssText = css.box
    const zoom = (name: string, by: number) => {
      const button = element('button', '', name)
      button.onclick = () => {
        const next = Math.min(maxZoom, Math.max(1, this.#view.zoom + by))
        this.setView({ ...this.#view, zoom: next })
      }
      return button
    }
    box.replaceChildren(zoom('Zoom in', 1), zoom('Zoom out', -1))
    this.#timer = setTimeout(() => this.#listeners.ready?.(undefined), 300)
  }

  on<Name extends keyof Events>(
    name: Name, listener: (value: Events[Name]) => void,
  ) {
    Object.assign(this.#listeners, { [name]: listener })
  }

  getView() {
    return { ...this.#view }
  }

  /** Every new view is announced, also one that the page asked for. */
  setView(view: View) {
    this.#view = { ...view }
    this.#draw()
    this.#listeners.view?.(this.getView())
  }

  setMarks(marks: Mark[]) {
    for (const [id, { node }] of this.#marks) {
      if (!marks.some((mark) => mark.id === id)) {
        node.remove()
        this.#marks.delete(id)
      }
    }
    for (const data of marks) {
      let node = this.#marks.get(data.id)?.node
      if (!node) {
        node = element('span', css.mark)
        node.onclick = () => this.#listeners.select?.(data.id)
        this.#box.append(node)
      }
      node.textContent = `● ${data.label}`
      this.#marks.set(data.id, { data, node })
    }
    this.#draw()
  }

  /** Opens an empty popup below a mark, and announces its element. */
  openPopup(id: string) {
    this.closePopup()
    const node = element('div', css.popup)
    this.#popup = { id, node }
    this.#box.append(node)
    this.#draw()
    this.#listeners.popup?.(node)
  }

  closePopup() {
    if (!this.#popup) return
    this.#popup.node.remove()
    this.#popup = null
    this.#listeners.popup?.(null)
  }

  destroy() {
    clearTimeout(this.#timer)
    this.#listeners = {}
    this.#box.classList.remove('has-map')
    this.#box.replaceChildren()
  }

  #draw() {
    const place = (node: HTMLElement, mark: Mark, below = 0) => {
      const { x, y, zoom } = this.#view
      node.style.left = `${50 + (mark.x - x) * zoom}%`
      node.style.top = `calc(${50 + (mark.y - y) * zoom}% + ${below}px)`
    }
    for (const { data, node } of this.#marks.values()) place(node, data)
    const under = this.#popup && this.#marks.get(this.#popup.id)
    if (this.#popup && under) place(this.#popup.node, under.data, 24)
  }
}
