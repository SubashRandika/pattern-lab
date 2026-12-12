import type { ReactNode } from 'react'

/** Words on the left, the code they describe on the right. The code stays in view while its words are read. */
export function Row({ children, code, tall = false }: { children: ReactNode; code?: ReactNode; tall?: boolean }) {
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] ${tall ? 'lg:min-h-[calc(100dvh-60px)]' : ''}`}>
      <div className="w-full min-w-0 space-y-5 px-5 py-8 text-[17px] leading-7 md:px-8 lg:ml-auto lg:max-w-[46rem]">{children}</div>
      {code && <div className="min-w-0 border-line bg-code lg:border-l"><div className="lg:sticky lg:top-bar lg:flex lg:max-h-[calc(100dvh-60px)] lg:flex-col">{code}</div></div>}
    </div>
  )
}
