import { apiGet } from '.'

export interface Hero {
  attributes: {
    heroTitle: string
    heroDescription: string
    heroBackgrounds: { data: { attributes: { url: string } }[] }
  }
}
export async function getHeroSection(
  locale: string = 'en',
): Promise<Hero | null> {
  try {
    const res = await apiGet<{ data: Hero }>(`homepage?locale=${locale}`)
    return res.data
  } catch (_) {
    return null
  }
}
