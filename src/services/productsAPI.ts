import axios from 'axios'

const BASE_URL = 'http://localhost:1337/api'

const apiData = axios.create({
	baseURL: BASE_URL,
	withCredentials: true,
})

export type NewComment = {
	description: string
}

export type NewProduct = {
	imageUrl: string
	name: string
	count: number
	size: { width: number; height: number }
	weight: number
	comments?: NewComment[]
}

export type ProductPatch = {
	imageUrl?: string
	name?: string
	count?: number
	size?: { width: number; height: number }
	weight?: number
}

export type UiComment = {
	id: string
	description: string
}

export const getProducts = async () => {
	const products = await apiData.get('/products?populate=*')
	return products.data.data
}

export const deleteProduct = async (documentId: string) => {
	await apiData.delete(`/products/${documentId}?populate=*`)
	return documentId
}

export const createProduct = async (product: NewProduct) => {
	const res = await apiData.post('/products', {
		data: {
			imageUrl: product.imageUrl,
			name: product.name,
			count: product.count,
			size: { width: product.size.width, height: product.size.height },
			weight: product.weight,
		},
	})

	const createdProduct = res.data.data
	return createdProduct
}

export const getProduct = async (documentId: string) => {
	const product = await apiData.get(`/products/${documentId}?populate=*`)
	return product.data.data
}

export const updateProduct = async (
	documentId: string,
	patch: ProductPatch
) => {
	const res = await apiData.put(`/products/${documentId}?populate=*`, {
		data: patch,
	})
	console.log(res.data.data)
	return res.data.data
}

export const createComment = async (productId: string, description: string) => {
	const res = await apiData.post('/comments', {
		data: {
			description,
			product: productId,
		},
	})

	const comment = res.data.data
	return {
		id: comment.id,
		description: comment.attributes.description,
		createdAt: comment.attributes.createdAt,
	} as UiComment
}

export const deleteComment = async (commentId: string) => {
	await apiData.delete(`/comments/${commentId}`)
	return commentId
}
