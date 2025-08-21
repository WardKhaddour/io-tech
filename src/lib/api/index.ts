import { RequestInit } from 'next/dist/server/web/spec-extension/request'

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:1337'

function apiURL(path: string) {
  return `${BASE}/api/${path}`
}

export async function apiGet<T>(
  path: string,
  locale?: string,
  init?: RequestInit,
): Promise<T> {
  const url = new URL(apiURL(path))

  if (locale) url.searchParams.set('locale', locale)
  const res = await fetch(url.toString(), {
    cache: 'no-store',
    ...init,
  })
  if (!res.ok) throw new Error(`GET ${path} ${res.status}`)
  return res.json() as Promise<T>
}

export async function apiPost<T>(path: string, body: object): Promise<T> {
  const res = await fetch(apiURL(path), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json() as Promise<T>
}
