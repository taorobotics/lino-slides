import { t } from './i18n.js'

// Only static provider links are used for key management. Requests go to the selected endpoint.
export const providers = [
  ['LinoRoute', 'LinoRoute', 'https://linoroute.com/v1', 'deepseek-v4.1-flash', 'https://linoroute.com/'],
  ['DeepSeek', 'DeepSeek', 'https://api.deepseek.com', 'deepseek-flash', 'https://platform.deepseek.com/api_keys'],
  ['Aliyun', t('aliyun'), 'https://dashscope.aliyuncs.com/compatible-mode/v1', 'qwen-plus', 'https://bailian.console.aliyun.com/'],
  ['SiliconFlow', t('silicon'), 'https://api.siliconflow.cn/v1', 'deepseek-ai/DeepSeek-V4-Flash', 'https://cloud.siliconflow.cn/account/ak'],
  ['OpenAI', 'OpenAI', 'https://api.openai.com/v1', 'gpt-4.1-mini', 'https://platform.openai.com/api-keys'],
  ['Gemini', 'Gemini', 'https://generativelanguage.googleapis.com/v1beta/openai', 'gemini-3.1-flash-lite', 'https://aistudio.google.com/apikey'],
  ['OpenRouter', 'OpenRouter', 'https://openrouter.ai/api/v1', 'openai/gpt-4.1-mini', 'https://openrouter.ai/settings/keys'],
  ['custom', t('customApi'), '', '', ''],
]

export function connection(id, base, name, key) {
  const [, label, preset] = providers.find(([value]) => value === id)
  const url = new URL(base)
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (
    (!/^https:\/\//i.test(base) && !(local && /^http:\/\//i.test(base))) ||
    /[?#@\\\s]/.test(base) || url.username || url.password ||
    /\/models\/*$/i.test(url.pathname) || (preset && base !== preset)
  ) throw Error('address')
  if (!name || /\s/.test(name) || /^sk-/i.test(name) || (key && (base.includes(key) || name.includes(key))))
    throw Error('fields')
  if ((preset && !key) || /[^\x21-\x7e]/.test(key)) throw Error('key')
  url.pathname = url.pathname.replace(/\/+$/, '')
  if (!/\/chat\/completions$/i.test(url.pathname)) {
    url.pathname = url.pathname.replace(/\/$/, '') + '/chat/completions'
  }
  return { id, label, base, name, key, url: url.href }
}

export async function requestChat({ url, name, key }, messages, signal) {
  const res = await fetch(url, {
    method: 'POST',
    redirect: 'error',
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    signal,
    headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: 'Bearer ' + key } : {}) },
    body: JSON.stringify({ model: name, messages }),
  })
  if (!res.ok) throw Error(String(res.status))
  const content = (await res.json()).choices?.[0]?.message?.content
  if (typeof content !== 'string' || !content.trim()) throw Error('content')
  return content
}
