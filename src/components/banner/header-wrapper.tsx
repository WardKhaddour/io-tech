'use client'

import { cn } from '@/lib/utils/cn'
import { useEffect, useState } from 'react'

type Props = {
  children: React.ReactNode
}

export const HeaderWrapper: React.FC<Props> = ({ children }) => {
  const [fixedHeaderShown, setFixedHeaderShown] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      setFixedHeaderShown(window.scrollY > window.innerHeight / 2)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cn(
        'z-20 w-full',
        fixedHeaderShown &&
          'text-brown border-brown fixed start-0 top-0 border-b bg-white shadow-sm',
        !fixedHeaderShown && 'relative text-white',
      )}
    >
      {children}
    </div>
  )
}
