import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type SearchState = { q: string }
const initialState: SearchState = { q: '' }

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (s, a: PayloadAction<string>) => {
      s.q = a.payload
    },
  },
})

export const { setQuery } = searchSlice.actions
export const searchReducer= searchSlice.reducer
