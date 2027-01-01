import { processLines } from './domain/batch'

function yieldTask() {
  const browser = globalThis as typeof globalThis & { scheduler?: { yield(): Promise<void> } }
  return browser.scheduler?.yield() ?? new Promise<void>(resolve => setTimeout(resolve, 0))
}

export async function checkBatch(
  input: string,
  signal: AbortSignal,
  progress: (processed: number) => void,
  referenceYear?: number,
  pause = yieldTask,
) {
  const lines = processLines(input, { referenceYear })
  signal.throwIfAborted()
  let start = performance.now()
  let reported = -Infinity
  for (;;) {
    const step = lines.next()
    if (step.done) {
      progress(step.value.summary.total)
      signal.throwIfAborted()
      return step.value
    }
    if (step.value % 64 !== 0) continue
    const now = performance.now()
    if (now - start < 10) continue
    if (now - reported >= 80) {
      progress(step.value)
      reported = now
    }
    await pause()
    signal.throwIfAborted()
    start = performance.now()
  }
}
