import { RequestInit } from 'next/dist/server/web/spec-extension/request'

const BASE = process.env.STRAPI_URL || 'http://localhost:1337'
const TOKEN = process.env.STRAPI_API_TOKEN

export function apiURL(path: string) {
  return `${BASE}/api${path}`
}

export async function apiGet<T>(
  path: string,
  locale?: string,
  init?: RequestInit,
): Promise<T> {
  const url = new URL(apiURL(path))
  if (locale) url.searchParams.set('locale', locale)
  const res = await fetch(url.toString(), {
    headers: {
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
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
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json() as Promise<T>
}
