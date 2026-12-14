import Image, { type ImageProps } from 'next/image'

type PhotoProps = Omit<ImageProps, 'loading' | 'fetchPriority' | 'preload'> & {
  /** The photo people see first. It loads at once, before other images. */
  main?: boolean
}

export function Photo({ main = false, alt, ...props }: PhotoProps) {
  return <Image {...props} alt={alt} loading={main ? 'eager' : 'lazy'} fetchPriority={main ? 'high' : 'auto'} />
}
