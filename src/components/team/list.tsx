'use client'
import { TeamMember } from '@/lib/api/team'
import { cn } from '@/lib/utils/cn'
import Image from 'next/image'
import { use } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Carousel } from '../carousel'

const Member = ({ member }: { member: TeamMember }) => {
  const { name, role } = member
  return (
    <div className='flex w-full flex-col items-center text-center'>
      <Image
        src={'/images/avatar.png'}
        alt={name}
        width={192}
        height={192}
        className='bg-brown h-48 w-full object-cover'
      />
      <p className='text-2xl leading-loose font-medium'>{name}</p>
      <p className='text-purple font-bold'>{role}</p>
    </div>
  )
}

type Props = {
  team: Promise<TeamMember[]>
  className?: string
}
export const TeamList: React.FC<Props> = ({ team, className }) => {
  const members = use(team)
  if (!members.length) return null

  return (
    <div className={cn('relative w-full', className)}>
      <Carousel
        autoPlay
        showArrows
        renderNextArrow={goNext => (
          <button
            onClick={goNext}
            className='absolute end-8 top-1/2 -translate-y-1/2 cursor-pointer text-3xl'
          >
            <FiChevronRight className='rtl:rotate-180' />
          </button>
        )}
        renderPrevArrow={goPrev => (
          <button
            onClick={goPrev}
            className='absolute start-8 top-1/2 -translate-y-1/2 cursor-pointer text-3xl'
          >
            <FiChevronLeft className='rtl:rotate-180' />
          </button>
        )}
        slidesPerView={1}
        className='static mx-auto max-w-4xl items-center'
        breakpoints={{
          768: 3,
          640: 2,
        }}
        slides={members.map(member => (
          <Member key={member.id} member={member} />
        ))}
      />
    </div>
  )
}
