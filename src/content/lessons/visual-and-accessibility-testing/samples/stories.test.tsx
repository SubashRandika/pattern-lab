import { composeStories } from '@storybook/react'
import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import * as stories from './box-office.stories'

const { Booked, SoldOut } = composeStories(stories)

test('the story Booked books a seat', async () => {
  await Booked.run()
})

test('nobody can pay when all is sold out', async () => {
  await SoldOut.run()
  expect(screen.getByRole('button', { name: 'Pay €24' })).toBeDisabled()
})
