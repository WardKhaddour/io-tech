import { apiPost } from '.'

export async function addSubscriber(email: string) {
  await apiPost('subscribers', {
    body: { email },
  })
}
