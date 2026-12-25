// system/date-field.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'
import { DateField } from './date-field'

const meta = {
  title: 'DateField',
  component: DateField,
  tags: ['stable'],
  args: { label: 'Day', value: '', onValueChange: () => {} },
} satisfies Meta<typeof DateField>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Chosen: Story = { args: { value: '2027-04-03' } }

export const WithHint: Story = { args: { hint: 'We are closed on Sunday.' } }
