import { expect, test } from 'vitest'

test('Vitest runs TypeScript in the test environment', () => {
  expect(import.meta.env.MODE).toBe('test')
})
