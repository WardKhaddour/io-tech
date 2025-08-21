import { Team, Testimonials } from '@/components'

export default async function HomePage() {
  return (
    <main className='mb-8'>
      <Team />
      <Testimonials />
    </main>
  )
}
