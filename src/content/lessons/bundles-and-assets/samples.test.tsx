import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { CheckoutButton } from './samples/checkout'
import { Gallery } from './samples/gallery'
import { Gallery as AltRight } from './samples/mistake-alt-right'
import { Gallery as AltWrong } from './samples/mistake-alt-wrong'
import { ProductPhoto as LazyWrong } from './samples/mistake-lazy-wrong'
import { Gallery as PreloadWrong } from './samples/mistake-preload-wrong'
import { Banner as SizeRight } from './samples/mistake-size-right'
import { Banner as SizeWrong } from './samples/mistake-size-wrong'
import { ProductPage as TitlesRight } from './samples/mistake-titles-right'
import { ProductPage as TitlesWrong } from './samples/mistake-titles-wrong'
import { product } from './samples/product'
import Product1 from './samples/product-1'
import Product2 from './samples/product-2'
import ProductPage from './samples/product-page'
import { ProductPhoto } from './samples/product-photo'
import { Page as Head } from './samples/question-head'
import Recap from './samples/recap'
import { Photo } from './samples/typed-photo'

// React DOM keeps resource hints in the <head> after a page leaves. Each test starts with an empty one, after the page is gone.
afterEach(() => {
  cleanup()
  document.head.replaceChildren()
})

const photo = (name: string | RegExp) => screen.getByRole('img', { name })
const head = (selector: string) => document.head.querySelectorAll(selector)

describe('the problem', () => {
  test('1: the full-size photo, with no width or height, is loaded as soon as it is seen', () => {
    render(<Product1 />)
    const img = photo('Red running shoes, seen from the side')
    expect(img).toHaveAttribute('src', '/photos/red-shoes-4000.jpg')
    expect([img.getAttribute('width'), img.getAttribute('height'), img.getAttribute('srcset')]).toEqual([null, null, null])
  })
  test('2: the page works, and its button keeps state', () => {
    render(<Product2 />)
    expect(screen.getAllByRole('paragraph')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Add to basket' }))
    expect(screen.getByRole('button', { name: 'In the basket' })).toBeInTheDocument()
  })
})

describe('implementations', () => {
  test('basic: the main photo keeps its space, offers smaller files, and loads at once', () => {
    render(<ProductPhoto />)
    const img = photo('Red running shoes, seen from the side')
    expect(img).toHaveAttribute('width', '1200')
    expect(img).toHaveAttribute('height', '800')
    expect(img).toHaveAttribute('loading', 'eager')
    expect(img).toHaveAttribute('fetchpriority', 'high')
    expect(img).toHaveAttribute('sizes', '(max-width: 640px) 100vw, 50vw')
    expect(img.getAttribute('srcset')).toContain(' 640w,')
    expect(img.getAttribute('src')).toMatch(/^\/_next\/image\?url=%2Fphotos%2Fred-shoes\.jpg/)
  })
  test('recommended: the page shows the main photo first, and the gallery waits', () => {
    render(<ProductPage />)
    expect(photo('Red running shoes, seen from the side')).toHaveAttribute('loading', 'eager')
    for (const { alt } of product.gallery) expect(photo(alt)).toHaveAttribute('loading', 'lazy')
    expect(screen.getAllByRole('paragraph')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Add to basket' }))
    expect(screen.getByRole('button', { name: 'In the basket' })).toBeInTheDocument()
    expect(head('link[rel="preload"]')).toHaveLength(0)
  })
  test('typescript: one prop decides whether a photo comes first', () => {
    render(<><Photo main src="/a.jpg" alt="First" width={10} height={10} /><Photo src="/b.jpg" alt="Later" width={10} height={10} /></>)
    expect([photo('First').getAttribute('loading'), photo('First').getAttribute('fetchpriority')]).toEqual(['eager', 'high'])
    expect([photo('Later').getAttribute('loading'), photo('Later').getAttribute('fetchpriority')]).toEqual(['lazy', 'auto'])
  })
  test('typescript: alt is required, and loading is decided by main', () => {
    // @ts-expect-error alt is required.
    const noAlt = () => <Photo src="/a.jpg" width={10} height={10} />
    // @ts-expect-error loading is not a prop of Photo.
    const loading = () => <Photo src="/a.jpg" alt="A" width={10} height={10} loading="eager" />
    expect([noAlt, loading]).toHaveLength(2)
  })
  test('real world: pointing at Checkout connects to the payment site and loads its script, once', () => {
    const onCheckout = vi.fn()
    render(<CheckoutButton onCheckout={onCheckout} />)
    expect(head('link[rel="preconnect"]')).toHaveLength(0)
    const button = screen.getByRole('button', { name: 'Checkout' })
    fireEvent.pointerEnter(button)
    fireEvent.focus(button)
    expect(head('link[rel="preconnect"][href="https://pay.example.com"]')).toHaveLength(1)
    expect(head('script[src="https://pay.example.com/sdk.js"][async]')).toHaveLength(1)
    fireEvent.click(button)
    expect(onCheckout).toHaveBeenCalledOnce()
  })
  test('recap: the main photo loads at once, and the chat script waits', () => {
    const { container } = render(<Recap />)
    expect(photo('Red running shoes, seen from the side')).toHaveAttribute('fetchpriority', 'high')
    expect(container.querySelector('script')).toBeNull()
    expect(head('script')).toHaveLength(0)
  })
})

describe('mistakes', () => {
  test('without loading="eager", the main photo is lazy', () => {
    render(<LazyWrong />)
    expect(photo('Red running shoes, seen from the side')).toHaveAttribute('loading', 'lazy')
    expect(photo('Red running shoes, seen from the side')).not.toHaveAttribute('fetchpriority')
  })
  test('React DOM moves both titles into the head, and keeps both', () => {
    render(<TitlesWrong />)
    expect([...head('title')].map((title) => title.textContent).sort()).toEqual(['12 reviews', 'Red running shoes'])
  })
  test('one title for the page', () => {
    render(<TitlesRight />)
    expect([...head('title')].map((title) => title.textContent)).toEqual(['Red running shoes'])
  })
  test('an image with neither a size nor fill stops with an error', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<SizeWrong src="/banner.jpg" />)).toThrow('Image with src "/banner.jpg" is missing required "width" property.')
  })
  test('with fill, the image takes the size of its parent', () => {
    render(<SizeRight src="/banner.jpg" />)
    const img = photo('This week: shoes for trail running')
    expect(img).toHaveStyle({ position: 'absolute', width: '100%', height: '100%' })
    expect(img).toHaveAttribute('sizes', '100vw')
  })
  test('preloading every photo puts a link for each into the head', () => {
    render(<PreloadWrong photos={product.gallery} />)
    expect(head('link[rel="preload"][as="image"]')).toHaveLength(3)
  })
  test('a gallery left lazy preloads nothing', () => {
    render(<Gallery photos={product.gallery} />)
    expect(head('link[rel="preload"]')).toHaveLength(0)
  })
  test('a file name as alt text is what a screen reader reads', () => {
    render(<AltWrong />)
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual(['red-shoes-top.jpg', 'image', 'divider'])
  })
  test('alt text that describes, and an empty one for decoration', () => {
    render(<AltRight />)
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual(['The shoes from above', 'The sole, with its deep grooves'])
    expect(document.querySelector('img[alt=""]')).not.toBeNull()
  })
})

describe('questions', () => {
  test('head: one preload link, and both titles', () => {
    render(<Head />)
    expect(head('link[rel="preload"][href="/photos/red-shoes.jpg"]')).toHaveLength(1)
    expect(head('title')).toHaveLength(2)
  })
})
