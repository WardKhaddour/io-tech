import { apiGet } from '.'
import { Service } from './services'
import { TeamMember } from './team'

export interface SearchResult {
  services: Service[]
  team: TeamMember[]
}

export async function search(
  { searchTerm, page }: { searchTerm: string; page?: string },
  locale: string = 'en',
): Promise<SearchResult> {
  try {
    const res = await apiGet<SearchResult>(
      `search?q=${searchTerm}&locale=${locale}&pagination[page]=${page}`,
    )

    return res
  } catch (_) {
    return {
      services: [],
      team: [],
    }
  }
}
