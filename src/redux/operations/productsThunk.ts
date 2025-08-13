import { createAsyncThunk } from '@reduxjs/toolkit'
import {
	createComment,
	createProduct,
	deleteComment,
	deleteProduct,
	getProduct,
	getProducts,
	updateProduct,
	type NewProduct,
	type ProductPatch,
} from '../../services/productsAPI'

type ThunkCfg = { rejectValue: string }
const toMsg = (e: unknown) => (e instanceof Error ? e.message : String(e))

export const getProductsThunk = createAsyncThunk<unknown[], void, ThunkCfg>(
	'products/getAll',
	async (_, thunkApi) => {
		try {
			const data = await getProducts()
			return data
		} catch (error: unknown) {
			return thunkApi.rejectWithValue(toMsg(error))
		}
	}
)

export const deleteProductsThunk = createAsyncThunk<string, string, ThunkCfg>(
	'products/delete',
	async (id, thunkApi) => {
		try {
			const data = await deleteProduct(id)
			return data as string
		} catch (error: unknown) {
			return thunkApi.rejectWithValue(toMsg(error))
		}
	}
)

export const addProductsThunk = createAsyncThunk<unknown, NewProduct, ThunkCfg>(
	'products/add',
	async (product, thunkApi) => {
		try {
			const data = await createProduct(product)
			return data
		} catch (error: unknown) {
			return thunkApi.rejectWithValue(toMsg(error))
		}
	}
)

export const getProductThunk = createAsyncThunk<unknown, string, ThunkCfg>(
	'product/getOne',
	async (id, thunkApi) => {
		try {
			const data = await getProduct(id)
			return data
		} catch (error: unknown) {
			return thunkApi.rejectWithValue(toMsg(error))
		}
	}
)

export const updateProductThunk = createAsyncThunk<
	unknown,
	{ id: string; patch: ProductPatch },
	ThunkCfg
>('product/updateOne', async ({ id, patch }, thunkApi) => {
	try {
		const updated = await updateProduct(id, patch)
		return updated
	} catch (error: unknown) {
		return thunkApi.rejectWithValue(toMsg(error))
	}
})

export const addCommentThunk = createAsyncThunk<
	unknown,
	{ productId: string; description: string },
	ThunkCfg
>('product/addComment', async ({ productId, description }, thunkApi) => {
	try {
		const comment = await createComment(productId, description)
		return comment
	} catch (error: unknown) {
		return thunkApi.rejectWithValue(toMsg(error))
	}
})

export const deleteCommentThunk = createAsyncThunk<string, string, ThunkCfg>(
	'product/deleteComment',
	async (commentId, thunkApi) => {
		try {
			await deleteComment(commentId)
			return commentId
		} catch (error: unknown) {
			return thunkApi.rejectWithValue(toMsg(error))
		}
	}
)
