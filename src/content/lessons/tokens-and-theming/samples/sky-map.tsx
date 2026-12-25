import { useEffect, useRef, useState } from 'react'

const stars = [[20, 30], [70, 12], [110, 60], [160, 40]] as const

export function SkyMap({ theme }: { theme: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const pen = canvas.current!.getContext('2d')!
    pen.clearRect(0, 0, 200, 80)
    pen.fillStyle = getComputedStyle(canvas.current!).color
    for (const [x, y] of stars) pen.fillRect(x, y, 4, 4)
  }, [theme])

  return <canvas ref={canvas} width={200} height={80}
    role="img" aria-label="Four stars of the Winter Sky" />
}

export function Page() {
  const [theme, setTheme] = useState('light')
  return (
    <div data-theme={theme}>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <SkyMap theme={theme} />
    </div>
  )
}
