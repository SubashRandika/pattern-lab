/** What the page and all parts agree on. There is no React in here. */
export type Part<Props> = {
  mount(
    element: HTMLElement,
    props: Props,
    onError: (error: unknown) => void,
  ): Mounted<Props>
}

export type Mounted<Props> = {
  update(props: Props): void
  unmount(): void
}

export type DayProps = { guest: string; onBooked: (plan: string) => void }
