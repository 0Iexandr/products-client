import { createSlice } from '@reduxjs/toolkit'
import {
	addCommentThunk,
	deleteCommentThunk,
	getProductThunk,
	updateProductThunk,
} from '../operations/productsThunk'

type Comment = {
	id: number | string
	documentId?: string
	description: string
	createdAt?: string
}

type Product = {
	documentId?: string
	imageUrl: string
	name: string
	count: number
	size: { width: number; height: number }
	weight: number
	comments?: Comment[]
}

type ProductState = {
	item: Product | null
	error: string | null
	isLoading: boolean
}

const initialState: ProductState = {
	item: null,
	error: null,
	isLoading: false,
}

export const productSlice = createSlice({
	name: 'product',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(getProductThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(getProductThunk.fulfilled, (state, action) => {
				state.isLoading = false
				state.item = action.payload as Product
			})
			.addCase(getProductThunk.rejected, (state, action) => {
				state.isLoading = false
				state.error =
					(action.payload as string) ??
					action.error.message ??
					'Failed to load product'
			})

			.addCase(updateProductThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(updateProductThunk.fulfilled, (state, action) => {
				state.isLoading = false
				const prev: Product = state.item ?? {
					imageUrl: '',
					name: '',
					count: 0,
					size: { width: 0, height: 0 },
					weight: 0,
					comments: [],
				}
				const product = action.payload as Product
				state.item = {
					...prev,
					...product,
					size: product.size ?? prev.size,
					comments: prev.comments ?? [],
				}
			})
			.addCase(updateProductThunk.rejected, (state, action) => {
				state.isLoading = false
				state.error =
					(action.payload as string) ??
					action.error.message ??
					'Failed to update product'
			})

			.addCase(addCommentThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(addCommentThunk.fulfilled, (state, action) => {
				state.isLoading = false
				if (!state.item) return
				const newComment = action.payload as Comment
				state.item.comments = [newComment, ...(state.item.comments ?? [])]
			})
			.addCase(addCommentThunk.rejected, (state, action) => {
				state.isLoading = false
				state.error =
					(action.payload as string) ??
					action.error.message ??
					'Failed to add comment'
			})

			.addCase(deleteCommentThunk.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(deleteCommentThunk.fulfilled, (state, action) => {
				state.isLoading = false
				if (!state.item) return
				const deletedId = action.payload as string | number
				state.item.comments = (state.item.comments ?? []).filter(
					c => String(c.id) !== String(deletedId)
				)
			})
			.addCase(deleteCommentThunk.rejected, (state, action) => {
				state.isLoading = false
				state.error =
					(action.payload as string) ??
					action.error.message ??
					'Failed to delete comment'
			})
	},
})

export default productSlice.reducer
