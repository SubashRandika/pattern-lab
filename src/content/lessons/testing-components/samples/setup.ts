// vitest.config.ts names this file in test.setupFiles, and sets test.environment to 'jsdom'.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
