import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'bundles-and-assets',
  cast: { square: ['ProductPage'], circle: ['Image'], triangle: ['Script'], bar: ['AddToBasket'] },

  recap: {
    idea: 'Send each visitor only what the first screen needs, at the size it needs. Let `Image`, `next/font` and `Script` do the work, keep `\'use client\'` on the interactive parts, and measure before and after.',
    sample: 'recap.tsx',
    use: ['A page is slow to show its main content on a phone', '`next analyze` shows a large library on a page'],
    avoid: ['Hurrying everything. When everything comes first, nothing does', 'Guessing. Measure the page and its JavaScript first'],
    remember: [
      'Give the main image `loading="eager"` and `fetchPriority="high"`. Leave the others lazy.',
      '`sizes` lets a phone download a smaller file.',
      '`\'use client\'` sends a file, and everything it imports, to the browser.',
      '`preconnect`, `preload` and `preinit` from `react-dom` start work early, and only once.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A shop sells running shoes. On a laptop, the product page is quick. On a phone, on a train, people wait for the photo, then the text jumps, and only then does the button work. Three changes, each reasonable on its own, made it so.' },
    { type: 'evolution', steps: [
      { label: '1. The photo from the camera', note: 'The photo is 4,000 pixels wide, and every phone downloads all of it. It has no `width` and `height`, so the browser keeps no room for it: when it arrives, **the text below jumps down**.', sample: 'product-1.tsx', marks: [7, 7] },
      { label: '2. One button with state', note: 'The page gets an “Add to basket” button, which needs state, so someone writes `\'use client\'` at the top of the page. Now the page **and everything it imports** go to the browser as JavaScript, also the library that only formats the description.', sample: 'product-2.tsx', marks: [1, 1] },
      { label: '3. Help from other sites', note: 'The font comes from another site, so the browser has to connect to it before the text looks right. And a chat widget loads on every page, soon after the shop’s own code, although few people open it.', sample: 'layout-3.tsx', marks: [8, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every visitor pays.** A larger photo or library costs time on every visit, and most on slow phones.',
      '**Each addition looks small.** One image, one button, one script. Nobody sees the total until somebody measures it.',
      '**Other sites add their own waits.** Each new site means another connection before its files can even start.',
    ] },
    { type: 'prose', text: 'What does the first screen need, and how do you send only that, at the right size?' },
  ],

  concept: [
    { type: 'prose', text: 'Before people can use a page, the browser downloads its HTML, styles, fonts, images and JavaScript, and runs the JavaScript. Three of Google’s Core Web Vitals say how that feels: **Largest Contentful Paint**, when the main content appears; **Cumulative Layout Shift**, how much the page jumps; and **Interaction to Next Paint**, how quickly it answers.' },
    { type: 'heading', text: 'What to do with each kind of file' },
    { type: 'table', head: ['File', 'What goes wrong', 'What helps', 'From'], rows: [
      ['The main photo', 'Too large, or loaded lazily', '`Image` with `sizes`, `loading="eager"` and `fetchPriority="high"`', 'Next.js, HTML'],
      ['Other images', 'Downloaded before anyone scrolls to them', '`Image`, which is lazy unless told otherwise', 'Next.js'],
      ['Fonts', 'Another site to connect to', '`next/font`, which serves the files with the rest of the site', 'Next.js'],
      ['Scripts from other sites', 'They compete with your own code', '`Script` with `strategy="lazyOnload"`', 'Next.js'],
      ['Your own JavaScript', 'Libraries sent to the browser that only format text', '`\'use client\'` on the interactive parts only', 'Next.js, React'],
      ['Files and sites found late', 'The browser learns about them too late', '`preconnect`, `prefetchDNS`, `preload` and `preinit`', 'React DOM 19'],
    ] },
    { type: 'heading', text: 'Images' },
    { type: 'prose', text: '`Image`, from `next/image`, resizes each picture on the server, and offers it in several widths. `width` and `height` give its shape, so the browser keeps the room free. `sizes` says how wide it will be on screen, so a phone picks a small file. Every image is lazy by default: it loads when it comes near the screen. That is right for most images, and wrong for the main one.' },
    { type: 'code', sample: 'product-photo.tsx', marks: [7, 9] },
    { type: 'prose', text: 'Since Next.js 16, the `priority` prop is deprecated. Use `loading="eager"` and `fetchPriority="high"`, as here. `preload` adds a link to the `<head>`, for an image the browser would otherwise find late.' },
    { type: 'heading', text: 'JavaScript' },
    { type: 'prose', text: 'In the Next.js App Router, a component runs on the server unless its file, or a file that imports it, starts with `\'use client\'`. A library that only formats text then costs the visitor nothing. `\'use client\'` sends the file **and everything it imports** to the browser, so put it on the small parts that need state or events, such as `AddToBasket`.' },
    { type: 'prose', text: 'To see what each page sends, run `next analyze`, from Next.js 16.1. It draws every module of each route as a box, as large as the module. Measure before a change and after it.' },
    { type: 'heading', text: 'Telling the browser early' },
    { type: 'prose', text: 'React DOM 19 has four functions that start work before the browser would find it by itself. Call them while rendering or in an event handler. React DOM adds the tag to the `<head>` once, however often they are called.' },
    { type: 'table', head: ['Function', 'What it starts'], rows: [
      ['`prefetchDNS(url)`', 'Looking up the address of another site'],
      ['`preconnect(url)`', 'The whole connection to another site'],
      ['`preload(url, { as })`', 'Downloading a file, such as an image, a font, a style sheet or a script'],
      ['`preinit(url, { as })`', 'Downloading and running a script, or applying a style sheet'],
    ] },
    { type: 'prose', text: 'React DOM 19 also moves a `<title>`, `<meta>` or `<link>` written in any component into the `<head>`. In Next.js, a page usually sets these with its `metadata` instead.' },
    { type: 'callout', title: 'Pattern or API?', text: '`preload`, `preconnect` and the others are **React DOM APIs**. `next/image`, `next/font`, `next/script` and `next analyze` are **Next.js**. Sending each visitor only what the first screen needs is a **performance practice**.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Code Splitting** downloads large parts of a page only when somebody wants them.',
      '**Measuring Performance** shows how to measure before and after a change.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The main photo', sample: 'product-photo.tsx',
      notes: [
        { lines: [7, 7], text: 'The shape of the photo. The browser keeps the room free, so nothing jumps when it arrives.' },
        { lines: [8, 8], text: 'The full width on phones, half otherwise. `Image` offers widths from 384 to 3,840 pixels, and the browser picks one.' },
        { lines: [9, 9], text: 'This is the photo people see first, so it loads at once, before other images.' },
      ],
    },
    {
      stage: 'improved', title: 'Fonts and scripts', sample: 'layout.tsx',
      notes: [
        { lines: [5, 5], text: '`next/font` downloads the font when the site is built, and serves it with the rest of the site. The browser sends no request to Google.' },
        { lines: [9, 9], text: '`className` applies the font to the whole page.' },
        { lines: [12, 12], text: '`lazyOnload` loads the chat when the browser has nothing else to do.' },
      ],
    },
    {
      stage: 'recommended', title: 'A page that sends little JavaScript', sample: 'product-page.tsx',
      notes: [
        { lines: [1, 1], text: '`AddToBasket` is the only Client Component: its own file starts with `\'use client\'`.' },
        { lines: [12, 12], text: 'The page runs on the server, so the formatting library stays there. Only the paragraphs reach the browser.' },
        { lines: [14, 14], text: 'The photos of the gallery are lazy, so they wait until people scroll to them.' },
      ],
    },
    {
      stage: 'typescript', title: 'One prop for the main photo', sample: 'typed-photo.tsx',
      notes: [
        { lines: [1, 1], text: '`ImageProps` describes every prop of `Image`. `alt` is required.' },
        { lines: [3, 6], text: 'The props that decide the order of loading are left out, and replaced by `main`. TypeScript refuses `loading` on a `Photo`.' },
        { lines: [9, 9], text: 'One place decides how the main photo loads, for the whole site.' },
      ],
    },
    {
      stage: 'real-world', title: 'Checkout, warmed up', sample: 'checkout.tsx',
      notes: [
        { lines: [7, 8], text: 'Connect to the payment site, and download and run its script, before anyone has clicked.' },
        { lines: [10, 10], text: 'Pointing at the button, or moving the focus to it, starts the work. Asking again adds nothing.' },
      ],
    },
  ],

  applications: [
    { title: 'Product and article pages', why: 'One large photo or illustration at the top, and more further down. The first loads at once, and the others when people scroll.', sample: 'product-page.tsx' },
    { title: 'Banners of unknown size', why: 'Pictures from a content system often come without a size. `fill`, in a parent with a shape of its own, keeps the room free.', sample: 'mistake-size-right.tsx' },
    { title: 'Chat, support and analytics', why: 'Scripts from other sites compete with your own code. Few need to run before the page works, so load them late.', sample: 'layout.tsx' },
    { title: 'Checkout and sign-in on other sites', why: 'When a click is likely to lead to another site, connect to it early, and the next step is quicker.', sample: 'checkout.tsx' },
  ],

  mistakes: [
    { title: 'A lazy main photo', kind: 'performance', wrong: 'mistake-lazy-wrong.tsx', right: 'product-photo.tsx', why: 'The main photo is the largest thing on the first screen, and `Image` loads it lazily: the browser first lays out the page to find out that the photo is visible. Give the photo that people see first `loading="eager"` and `fetchPriority="high"`, and leave the others lazy.' },
    { title: 'A title in every component', kind: 'assumption', wrong: 'mistake-titles-wrong.tsx', right: 'mistake-titles-right.tsx', why: 'React DOM moves every `<title>` into the `<head>`, and keeps all of them. The page now has two titles, and nobody can say which one a browser or a search engine will use. Render one `<title>` per page, in the component that owns the page.' },
    { title: 'An image without a size', kind: 'implementation', wrong: 'mistake-size-wrong.tsx', right: 'mistake-size-right.tsx', why: 'The page stops with an error: `Image` needs `width` and `height`, to keep the room free while the picture loads. When the size is not known, use `fill`, inside a parent that has a shape and `position: relative`.' },
    { title: 'Preloading every photo', kind: 'overengineering', wrong: 'mistake-preload-wrong.tsx', right: 'gallery.tsx', why: 'Each photo of the gallery now has a preload link in the `<head>`, and they all compete with the main photo, although they are further down. When everything comes first, nothing does. Preload only what matters, and leave the rest lazy.' },
    { title: 'A file name as alt text', kind: 'accessibility', wrong: 'mistake-alt-wrong.tsx', right: 'mistake-alt-right.tsx', why: 'A screen reader reads “red-shoes-top.jpg” and “image” aloud. Describe what the photo shows, such as “The shoes from above”. A picture that only decorates gets `alt=""`, and is skipped.' },
  ],

  assessment: [
    { id: 'first', kind: 'single', objective: 0, prompt: 'A product page has a large photo at the top, and six small ones further down. Which should get `loading="eager"` and `fetchPriority="high"`?', options: [
      { text: 'Only the large photo at the top', correct: true, because: 'It is the main content of the first screen. The others can wait until people scroll.' },
      { text: 'All seven', correct: false, because: 'Then they compete, and the main photo waits for the small ones.' },
      { text: 'None of them: the browser decides', correct: false, because: '`Image` makes every image lazy, so the main photo would wait.' },
      { text: 'The six small ones, because they are quick', correct: false, because: 'They are below the first screen. Loading them first delays the photo people see.' },
    ] },
    { id: 'font', kind: 'boolean', objective: 1, prompt: 'With `next/font/google`, each visitor’s browser downloads the font from Google.', answer: false, because: 'Next.js downloads the font when the site is built, and serves it with the rest of the site. The browser sends no request to Google.' },
    { id: 'sizes', kind: 'scenario', objective: 0, prompt: 'A grid of photos has three columns on large screens, and one on phones. What lets a phone download a smaller file?', options: [
      { text: '`sizes="(max-width: 640px) 100vw, 33vw"`', correct: true, because: 'It tells the browser how wide the image will be, so it picks the right width from the `srcset`.' },
      { text: 'A smaller `width` and `height`', correct: false, because: 'They give the shape and the room to keep, not the size on screen.' },
      { text: '`loading="lazy"`', correct: false, because: 'It changes when the image loads, not which file.' },
      { text: '`fetchPriority="low"`', correct: false, because: 'It changes the order of the downloads, not their size.' },
    ] },
    { id: 'where', kind: 'identify', objective: 2, prompt: 'Which of these comes from React DOM, and not from Next.js?', options: [
      { text: '`preconnect`', correct: true, because: 'It is part of `react-dom` since React 19, and works in any React app.' },
      { text: '`next/font`', correct: false, because: 'It is a module of Next.js.' },
      { text: '`Script` with `strategy="lazyOnload"`', correct: false, because: '`Script` comes from `next/script`.' },
      { text: '`next analyze`', correct: false, because: 'It is a command of Next.js.' },
    ] },
    { id: 'head', kind: 'predict', objective: 2, prompt: 'What does React DOM add to the `<head>`?', sample: 'question-head.tsx', options: [
      { text: 'One preload link, and two titles', correct: true, because: 'A preload is added once, however often it is asked for. Titles are all moved into the `<head>`, and all kept.' },
      { text: 'One preload link, and one title', correct: false, because: 'React DOM does not remove a second `<title>`. Render one per page.' },
      { text: 'Two preload links, and two titles', correct: false, because: 'React DOM adds a preload for the same file only once.' },
      { text: 'Nothing: only Next.js changes the `<head>`', correct: false, because: 'React DOM 19 does this by itself, in any app.' },
    ] },
    { id: 'chat', kind: 'spot-bug', objective: 1, prompt: 'Few people open the chat. Which line makes every page download it before the shop’s own code?', sample: 'question-chat.tsx', line: 9, because: '`beforeInteractive` loads the script before any of the site’s own code, on every page. It is meant for scripts that the whole site needs first, such as a cookie consent manager. A chat can use `lazyOnload`.' },
    { id: 'library', kind: 'scenario', objective: 1, prompt: '`next analyze` shows that a date library is a third of the JavaScript of the product page. It formats one date. What is best?', options: [
      { text: 'Format the date on the server, or with `Intl.DateTimeFormat`, which the browser already has', correct: true, because: 'Either way, the library is no longer sent to the browser.' },
      { text: 'Preload the library, so that it arrives sooner', correct: false, because: 'It still has to be downloaded and run, only earlier.' },
      { text: 'Load it with `lazy` when the page opens', correct: false, because: 'The date is on the first screen, so the library would still be needed at once.' },
      { text: 'Add `\'use client\'` to the file that uses it', correct: false, because: 'That sends the file and the library to the browser. It is the cause, not the cure.' },
    ] },
    { id: 'lazy', kind: 'boolean', objective: 0, prompt: 'Images from `next/image` load lazily unless you say otherwise.', answer: true, because: '`loading` is `"lazy"` by default. The main image needs `loading="eager"`.' },
  ],

  references: [
    { title: 'Next.js: Image component', url: 'https://nextjs.org/docs/app/api-reference/components/image' },
    { title: 'Next.js: Font module', url: 'https://nextjs.org/docs/app/api-reference/components/font' },
    { title: 'Next.js: Script component', url: 'https://nextjs.org/docs/app/api-reference/components/script' },
    { title: 'Next.js: Optimizing package bundling', url: 'https://nextjs.org/docs/app/guides/package-bundling' },
    { title: 'React: preload', url: 'https://react.dev/reference/react-dom/preload' },
    { title: 'React: <title>', url: 'https://react.dev/reference/react-dom/components/title' },
    { title: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
  ],
}
