import { Team, TeamListSkeleton, Testimonials } from '@/components'
import { Suspense } from 'react'

export default async function HomePage() {
  return (
    <main className='mb-8'>
      <Suspense fallback={<TeamListSkeleton />}>
        <Team />
      </Suspense>
      <Testimonials />
    </main>
  )
}
