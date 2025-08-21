import { Skeleton } from '../skeleton'

export const ServicesSkeleton = () => {
  return (
    <div className='flex flex-col gap-5'>
      <Skeleton count={3} height={200} />
    </div>
  )
}
