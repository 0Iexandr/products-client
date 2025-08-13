import type { RootState } from '../store'

export const selectProduct = (state: RootState) => state.product.item
export const selectIsProductLoading = (state: RootState) =>
	state.product.isLoading
