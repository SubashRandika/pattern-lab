import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { DonorCard } from './donor-card'

test('shows the blood group', async () => {
  render(<DonorCard group={Promise.resolve('0+')} />)
  expect(await screen.findByText('Blood group 0+')).toBeVisible()
})
