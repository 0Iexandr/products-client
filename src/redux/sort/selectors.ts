import { createSelector } from '@reduxjs/toolkit'
import type { SortDir, SortKey } from './sortSlice'
import type { RootState } from '../store';

type ProductLite = { name: string; count: number } & Record<string, unknown>

type SortState = { key: SortKey; dir: SortDir }

export const selectSort = (state: RootState): SortState => state.sort
export const selectProducts = (state: RootState): ProductLite[] =>
	state.products.items as ProductLite[]

function sortProducts<T extends { name: string; count: number }>(
	products: T[],
	key: SortKey,
	dir: SortDir
): T[] {
	const byName = (a: T, b: T) =>
		a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
	const byCount = (a: T, b: T) => (a.count - b.count) * (dir === 'asc' ? 1 : -1)

	if (key === 'name_then_count') {
		return [...products].sort((a, b) => {
			const n = byName(a, b)
			if (n !== 0) return n
			return a.count - b.count
		})
	}
	if (key === 'name') {
		return [...products].sort((a, b) =>
			dir === 'asc' ? byName(a, b) : byName(b, a)
		)
	}
	return [...products].sort(byCount)
}

export const selectSortedProducts = createSelector(
	[selectProducts, selectSort],
	(products, sort) => sortProducts(products, sort.key, sort.dir)
)
