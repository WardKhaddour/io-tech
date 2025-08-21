import { apiGet } from '.'

export interface TeamMember {
  id: number
  documentId: string
  name: string
  role: string
  bio: string
}

export async function getTeamMembers(
  locale: string = 'en',
): Promise<TeamMember[]> {
  try {
    const res = await apiGet<{ data: TeamMember[] }>(
      `team-members?locale=${locale}`,
    )
    return res.data
  } catch (_) {
    return []
  }
}
