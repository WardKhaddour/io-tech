import { createSlice } from '@reduxjs/toolkit'

type LanguageState = { language: 'en' | 'ar' }
const initialState: LanguageState = { language: 'en' }

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: state => {
      state.language = state.language === 'en' ? 'ar' : 'en'
    },
  },
})

export const { toggleLanguage } = languageSlice.actions
export const languageReducer = languageSlice.reducer
