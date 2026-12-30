// The browser editor and CLI each load this module once per session. Retain
// only the seed, never the prompt, student choices or an answer key.
const sessionSeed = Math.floor(Math.random() * 2 ** 32)

export function quizOrder(title, rows, student) {
  const order = rows.map((_, index) => index)
  if (order.length < 2) return order
  if (!student) {
    // Teacher decks keep their existing presentation order and note letters.
    const sum = Array.from(String(title ?? '')).reduce((n, c) => n + c.codePointAt(0), 0)
    const offset = 1 + sum % (order.length - 1)
    return order.slice(offset).concat(order.slice(0, offset))
  }

  // A deterministic Fisher-Yates shuffle within the session. Content rather
  // than object identity matches separately normalized copies of the deck.
  let state = sessionSeed
  for (const c of JSON.stringify([title, ...rows])) {
    state = Math.imul(state ^ c.codePointAt(0), 16777619)
  }
  for (let i = order.length - 1; i > 0; i--) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    const j = Math.floor(state / 2 ** 32 * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
