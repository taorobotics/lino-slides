import assert from 'node:assert/strict'
import test from 'node:test'
import { composeDeck } from '../src/compose.js'

const input = '公司介绍与主营业务'
const list = n => Array.from({ length: n }, (_, i) => (i + 1) + '. 标题' + (i + 1)).join('\n')
const batch = (start, n) => Array.from({ length: n }, (_, i) =>
  (start + i === 1 ? '# ' : '## ') + '标题' + (start + i) + '\n项目介绍\n> 讲者备注'
).join('\n\n')

test('auto and ten-slide modes make one request with unmodified source text', async () => {
  for (const count of [0, 10]) {
    const size = count || 17
    const requests = []
    const events = []
    const result = await composeDeck({
      input, count, theme: 'atlas',
      async ask(system, user) {
        requests.push(user)
        return '```markdown\n' + batch(1, size) + '\n```'
      },
      progress: (...args) => events.push(args),
    })
    assert.deepEqual(requests, [input])
    assert.deepEqual(events, [[0, count], [size, size]])
    assert.equal(result.theme, 'atlas')
    assert.equal(result.title, '标题1')
    assert.equal(result.slides.length, size)
  }
})

test('long decks use one outline and sequential batches of at most ten pages', async () => {
  for (const count of [20, 24, 25, 30, 40, 50, 100]) {
    const events = []
    let request = 0
    const result = await composeDeck({
      count, input,
      async ask(system, user) {
        if (request++ === 0) {
          assert.equal(user, input)
          return list(count)
        }
        assert.deepEqual(JSON.parse(user), { source: input, outline: list(count) })
        const first = (request - 2) * 10 + 1
        const last = Math.min(first + 9, count)
        assert.ok(system.includes('slides ' + first + ' to ' + last + ' of ' + count))
        return batch(first, last - first + 1)
      },
      progress: (...args) => events.push(args),
    })
    assert.equal(request, Math.ceil(count / 10) + 1)
    assert.deepEqual(events, Array.from({ length: request }, (_, i) => [Math.min(i * 10, count), count]))
    assert.equal(result.slides.length, count)
    assert.equal(result.slides[0].layout, 'cover')
    assert.equal(result.slides.filter(slide => slide.layout === 'cover').length, 1)
    assert.equal(result.slides.at(-1).title, '标题' + count)
    assert.ok(result.slides.every(slide => slide.notes === '讲者备注'))
    assert.equal(new Set(result.slides.map(slide => slide.id)).size, count)
  }
})

test('malformed responses stop immediately without retries or partial results', async () => {
  for (const responses of [
    [list(19)],
    [list(20).replace('2. ', '1. ')],
    [list(20), batch(1, 9)],
    [list(20), batch(2, 10)],
    [list(20), batch(1, 10), batch(1, 10)],
    [list(20), batch(1, 10), batch(10, 10)],
    [list(20), batch(1, 10), batch(11, 10).replace('## 标题13', '## [chart] 标题13')],
  ]) {
    let requests = 0
    await assert.rejects(composeDeck({ input, count: 20, ask: async () => responses[requests++] }), /^Error: format$/)
    assert.equal(requests, responses.length)
  }
  for (const raw of ['', '<script>oops</script>', 'No heading', '# Title\n## Empty', '# A\n# B', batch(1, 101)]) {
    await assert.rejects(composeDeck({ input, ask: async () => raw }), /^Error: format$/)
  }
})

test('request failures propagate unchanged and cancel remaining batches', async () => {
  const failure = new Error('429')
  let requests = 0
  await assert.rejects(composeDeck({
    input, count: 100,
    ask: async () => {
      if (++requests === 1) return list(100)
      if (requests === 2) return batch(1, 10)
      throw failure
    },
  }), error => error === failure)
  assert.equal(requests, 3)
})
