import type { RootState } from '../store'

export const selectProducts = (state: RootState) => state.products.items
export const selectIsProductsLoading = (state: RootState) =>
	state.products.isLoading
