import { getNews } from './company'

// app/news/page.tsx
export const revalidate = 600 // seconds

export default async function NewsPage() {
  const news = await getNews()

  return (
    <main>
      <h1>News</h1>
      <ul>
        {news.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </main>
  )
}
