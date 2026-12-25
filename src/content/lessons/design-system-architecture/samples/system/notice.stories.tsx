// system/notice.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { Notice } from './notice'

const meta = {
  title: 'Notice',
  component: Notice,
  tags: ['trial'],
  args: { children: 'Your request is on its way.' },
} satisfies Meta<typeof Notice>

export default meta

export const Short: StoryObj<typeof meta> = {}
