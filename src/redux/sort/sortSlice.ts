import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type SortKey = 'name_then_count' | 'name' | 'count'
export type SortDir = 'asc' | 'desc'

export interface SortState {
	key: SortKey
	dir: SortDir
}

const initialState: SortState = {
	key: 'name_then_count',
	dir: 'asc',
}

export const sortSlice = createSlice({
	name: 'sort',
	initialState,
	reducers: {
		setSort: (state, action: PayloadAction<SortState>) => {
			state.key = action.payload.key
			state.dir = action.payload.dir
		},
	},
})

export const { setSort } = sortSlice.actions
export default sortSlice.reducer
