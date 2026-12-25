// system/old-date-field.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { OldDateField } from './old-date-field'

const meta = {
  title: 'OldDateField',
  component: OldDateField,
  tags: ['leaving'],
  args: { text: 'Day', date: '', setDate: () => {} },
} satisfies Meta<typeof OldDateField>

export default meta

export const Empty: StoryObj<typeof meta> = {}
