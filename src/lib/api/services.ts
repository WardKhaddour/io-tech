import { apiGet } from '.'

export interface Service {
  id: number
  title: string
  slug: string
  description: string
}

export async function getServices(locale: string = 'en'): Promise<Service[]> {
  try {
    const res = await apiGet<{ data: Service[] }>(`services?locale=${locale}`)

    return res.data
  } catch (_) {
    return []
  }
}

export async function getService(
  id: string,
  locale: string = 'en',
): Promise<Service | null> {
  try {
    const res = await apiGet<{ data: Service }>(
      `services/${id}?locale=${locale}`,
    )

    return res.data
  } catch (_) {
    return null
  }
}
