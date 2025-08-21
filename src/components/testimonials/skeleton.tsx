import { Skeleton } from '../skeleton'

export const TestimonialsListSkeleton = () => {
  return (
    <div className='flex flex-wrap items-center gap-10'>
      <Skeleton count={3} height={200} />
    </div>
  )
}
