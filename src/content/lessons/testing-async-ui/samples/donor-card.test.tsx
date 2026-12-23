import { act, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { DonorCard } from './donor-card'

test('shows the fallback, then the card', async () => {
  const answer = Promise.withResolvers<string>()
  await act(async () => { render(<DonorCard group={answer.promise} />) })
  expect(screen.getByText('Loading your card…')).toBeVisible()

  await act(async () => answer.resolve('0+'))
  expect(screen.getByText('Blood group 0+')).toBeVisible()
})

test('shows a message when the card fails, and reports the error', async () => {
  const answer = Promise.withResolvers<string>()
  const onCaughtError = vi.fn()
  await act(async () => { render(<DonorCard group={answer.promise} />, { onCaughtError }) })

  await act(async () => answer.reject(new Error('No card')))
  expect(screen.getByRole('alert')).toHaveTextContent('Your card did not load.')
  expect(onCaughtError).toHaveBeenCalledOnce()
})
