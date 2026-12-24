export const looks = {
  tone: { plain: 'tone-plain', main: 'tone-main', danger: 'tone-danger' },
  size: { medium: 'size-medium', small: 'size-small' },
}

export type Look = {
  tone?: keyof typeof looks.tone
  size?: keyof typeof looks.size
  className?: string
}

export function buttonClass({ tone = 'plain', size = 'medium', className }: Look = {}) {
  const apart = tone === 'danger' && size === 'small' && 'stands-apart'
  return ['button', looks.tone[tone], looks.size[size], apart, className]
    .filter(Boolean).join(' ')
}
