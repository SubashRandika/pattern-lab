import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { BoxOffice } from './box-office'

const meta = {
  component: BoxOffice,
  args: { left: 12 },
} satisfies Meta<typeof BoxOffice>

export default meta
type Story = StoryObj<typeof meta>

export const SeatsLeft: Story = {}

export const SoldOut: Story = { args: { left: 0 } }

export const Booked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Pay €24' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('booked')
  },
}
