import { Locale } from 'next-intl'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { toggleLanguage } from './language-slice'

export const LanguageProvider = ({ locale }: { locale: Locale }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(toggleLanguage({ language: locale }))
  }, [dispatch, locale])
  return null
}
