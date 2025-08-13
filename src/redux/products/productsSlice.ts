import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import {
	addProductsThunk,
	deleteProductsThunk,
	getProductsThunk,
} from '../operations/productsThunk'

type ProductLite = { documentId: string } & Record<string, unknown>

interface ProductsState {
	items: ProductLite[]
	error: string | null
	isLoading: boolean
}

const initialState: ProductsState = {
	items: [],
	error: null,
	isLoading: false,
}

export const productsSlice = createSlice({
	name: 'products',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getProductsThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(getProductsThunk.fulfilled, (state, action) => {
				state.isLoading = false
				state.items = action.payload as ProductLite[]
			})
			.addCase(
				getProductsThunk.rejected,
				(state, action: PayloadAction<string | undefined>) => {
					state.isLoading = false
					state.error = action.payload ?? 'Failed to load products'
				}
			)
			.addCase(deleteProductsThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(
				deleteProductsThunk.fulfilled,
				(state, action: PayloadAction<string>) => {
					state.isLoading = false
					state.items = state.items.filter(p => p.documentId !== action.payload)
				}
			)
			.addCase(
				deleteProductsThunk.rejected,
				(state, action: PayloadAction<string | undefined>) => {
					state.isLoading = false
					state.error = action.payload ?? 'Failed to delete product'
				}
			)
			.addCase(addProductsThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(addProductsThunk.fulfilled, (state, action) => {
				state.isLoading = false
				state.items = [action.payload as ProductLite, ...state.items]
			})
			.addCase(
				addProductsThunk.rejected,
				(state, action: PayloadAction<string | undefined>) => {
					state.isLoading = false
					state.error = action.payload ?? 'Failed to add product'
				}
			)
	},
})

export default productsSlice.reducer
