import { apiGet } from '.'

export interface Client {
  id: number
  name: string
  testimonial: string
}

export async function getClients(locale: string = 'en'): Promise<Client[]> {
  try {
    const res = await apiGet<{ data: Client[] }>(`clients?locale=${locale}`)
    return res.data
  } catch (_) {
    return []
  }
}
