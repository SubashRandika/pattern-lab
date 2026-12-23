import { cacheLife } from 'next/cache'
import { getNews } from './company'

// app/news/page.tsx, with cacheComponents: true in next.config.ts
export default async function NewsPage() {
  'use cache'
  cacheLife({ revalidate: 600 })
  const news = await getNews()

  return news.map((line) => <p key={line}>{line}</p>)
}
