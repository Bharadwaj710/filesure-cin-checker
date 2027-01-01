import { expect, it, vi } from 'vitest'
import { checkBatch } from './checkBatch'
import { validateBatch } from './domain/batch'

const mixed = 'AAA-1234\r\n\r aaa1234 \nL17110ZZ2027XYZ019786\rbad\n'

it.each([256, 100000])('matches the synchronous batch for %i rows', async size => {
  const input = mixed.repeat(size / 4)
  const counts: number[] = []
  const result = await checkBatch(input, new AbortController().signal, n => counts.push(n), 2027, async () => {})
  expect(result).toEqual(validateBatch(input, { referenceYear: 2027 }))
  expect(result.summary).toEqual({ total: size, valid: size / 2, needs_review: size / 4, invalid: size / 4 })
  expect(counts.at(-1)).toBe(size)
  expect(counts.every((n, i) => n > (counts[i - 1] ?? 0))).toBe(true)
})

it('rejects before starting an aborted check', async () => {
  const progress = vi.fn()
  await expect(checkBatch(mixed, AbortSignal.abort(), progress)).rejects.toMatchObject({ name: 'AbortError' })
  expect(progress).not.toHaveBeenCalled()
})

it('captures the India year once across yields', async () => {
  const clock = vi.spyOn(performance, 'now').mockReturnValueOnce(0).mockReturnValue(12)
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-31T18:29:59Z'))
  try {
    const result = await checkBatch(mixed.repeat(32), new AbortController().signal, () => {}, undefined, async () => {
      vi.setSystemTime(new Date('2026-12-31T18:30:00Z'))
    })
    expect(result.results[2]?.outcome).toBe('invalid')
    expect(result.results[126]?.outcome).toBe('invalid')
  } finally {
    clock.mockRestore()
    vi.useRealTimers()
  }
})

it('stops at a yield without publishing a batch', async () => {
  const run = new AbortController()
  const progress = vi.fn()
  const clock = vi.spyOn(performance, 'now').mockReturnValueOnce(0).mockReturnValue(12)
  try {
    await expect(checkBatch(mixed.repeat(100), run.signal, progress, 2027, async () => run.abort()))
      .rejects.toMatchObject({ name: 'AbortError' })
    expect(progress.mock.calls).toEqual([[64]])
  } finally {
    clock.mockRestore()
  }
})
