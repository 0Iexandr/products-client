import { configureStore } from '@reduxjs/toolkit'
import { productsSlice } from './products/productsSlice'
import { productSlice } from './product/productSlice'
import { sortSlice } from './sort/sortSlice'
import {
	FLUSH,
	REHYDRATE,
	PAUSE,
	PERSIST,
	PURGE,
	REGISTER,
} from 'redux-persist'

export const store = configureStore({
	reducer: {
		[productsSlice.name]: productsSlice.reducer,
		[productSlice.name]: productSlice.reducer,
		[sortSlice.name]: sortSlice.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
			},
		}),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
