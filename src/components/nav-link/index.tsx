'use client'

import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/utils/cn'
import { LinkProps } from 'next/link'
import { AnchorHTMLAttributes } from 'react'

type ClassNameProps = {
  active?: string
  inactive?: string
  main?: string
}

type Props = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'className'
> & {
  href: LinkProps['href']
  className?: string | ClassNameProps
} & (
    | {
        children: React.ReactNode
        renderLink?: never
      }
    | {
        children?: never
        renderLink: (props: { isActive: boolean }) => React.ReactNode
      }
  )

export const NavLink = ({
  href,
  className = '',
  children,
  renderLink,
  ...rest
}: Props) => {
  const pathname = usePathname()
  const isActive =
    pathname === href || (typeof href === 'string' && pathname.includes(href))

  const computedClassName =
    typeof className === 'string'
      ? className
      : isActive
        ? (cn(className?.active, className.main) ?? '')
        : (cn(className?.inactive, className.main) ?? '')

  return (
    <Link href={href} className={computedClassName} {...rest}>
      {children ? children : renderLink?.({ isActive })}
    </Link>
  )
}
