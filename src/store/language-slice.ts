import { createSlice } from '@reduxjs/toolkit'
import { Locale } from 'next-intl'

type LanguageState = { language: Locale }
const initialState: LanguageState = { language: 'en' }

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: (state, action: { payload: { language: Locale } }) => {
      state.language = action.payload.language
    },
  },
})

export const { toggleLanguage } = languageSlice.actions
export const languageReducer = languageSlice.reducer
