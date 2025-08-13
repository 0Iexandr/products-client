import './ProductInfo.scss'

import { useEffect, useState, type ChangeEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import Loader from '../../components/Loader/Loader'
import Modal from '../../components/Modal/Modal'
import {
	addCommentThunk,
	deleteCommentThunk,
	getProductThunk,
	updateProductThunk,
} from '../../redux/operations/productsThunk'
import {
	selectIsProductLoading,
	selectProduct,
} from '../../redux/product/selectors'
import type { AppDispatch } from '../../redux/store'

type FormState = {
	imageUrl: string
	name: string
	count: number
	size: { width: number; height: number }
	weight: number
}

type Comment = {
	id: string | number
	documentId?: string
	description: string
	createdAt?: string
}

type Product = {
	id: string
	documentId: string
	imageUrl: string
	name: string
	count: number
	size?: { width: number; height: number }
	weight: number
	comments?: Comment[]
}

const ProductInfo = () => {
	const { productId } = useParams<{ productId: string }>()
	const dispatch = useDispatch<AppDispatch>()
	const product = useSelector(selectProduct) as Product | null
	const isLoading = useSelector(selectIsProductLoading)

	const [isEditOpen, setIsEditOpen] = useState<boolean>(false)
	const [newComment, setNewComment] = useState<string>('')
	const [form, setForm] = useState<FormState | null>(null)
	const submitting = isLoading

	useEffect(() => {
		if (productId) {
			dispatch(getProductThunk(productId))
		}
	}, [dispatch, productId])

	useEffect(() => {
		if (product) {
			setForm({
				imageUrl: product.imageUrl,
				name: product.name,
				count: product.count,
				size: {
					width: product.size?.width ?? 0,
					height: product.size?.height ?? 0,
				},
				weight: product.weight,
			})
		}
	}, [product])

	if (isLoading || !product || !form) return <Loader />

	const isValid =
		form.name?.trim() &&
		form.imageUrl?.trim() &&
		form.weight >= 0 &&
		form.count >= 0 &&
		form.size.width >= 0 &&
		form.size.height >= 0

	const handleSave = async () => {
		if (!isValid) return
		await dispatch(
			updateProductThunk({
				id: product.documentId,
				patch: {
					imageUrl: form.imageUrl,
					name: form.name,
					count: form.count,
					size: form.size,
					weight: form.weight,
				},
			})
		)
		setIsEditOpen(false)
	}

	const handleAddComment = async () => {
		const text = newComment.trim()
		if (!text || !productId || !product?.id) return
		await dispatch(
			addCommentThunk({ productId: product.id, description: text })
		)
		await dispatch(getProductThunk(productId))
		setNewComment('')
	}

	const handleDeleteComment = async (documentId?: string) => {
		if (!documentId || !productId) return
		await dispatch(deleteCommentThunk(documentId))
		await dispatch(getProductThunk(productId))
	}

	return (
		<section className='product'>
			<img src={product.imageUrl} alt={product.name} className='product__img' />
			<h2 className='product__title'>{product.name}</h2>
			<p className='product__subtitle'>Quantity: {product.count}</p>
			<h3 className='product__title'>Size:</h3>
			<p className='product__subtitle'>Width: {product.size?.width} cm</p>
			<p className='product__subtitle'>Height: {product.size?.height} cm</p>
			<p className='product__subtitle'>Weight: {product.weight}</p>

			<h3 className='product__title'>Comments</h3>
			<div style={{ display: 'grid', gap: 8, maxWidth: 520, marginBottom: 16 }}>
				<label className='form__label'>
					<span>Add comment</span>
					<textarea
						className='form__input'
						rows={3}
						value={newComment}
						onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
							setNewComment(e.target.value)
						}
						placeholder='Type your comment...'
					/>
				</label>
				<div>
					<button
						className='products__create-btn'
						onClick={handleAddComment}
						disabled={!newComment.trim() || isLoading}
					>
						Add comment
					</button>
				</div>
			</div>

			{product.comments?.length ? (
				<ul className='product__list'>
					{product.comments.map(comment => (
						<li
							key={comment.id}
							className='product__comment product__subtitle'
							style={{ display: 'grid', gap: 6 }}
						>
							<div>“{comment.description}”</div>
							<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
								<span>
									{comment.createdAt &&
										new Intl.DateTimeFormat('en-US', {
											month: 'short',
											day: '2-digit',
											year: 'numeric',
										}).format(new Date(comment.createdAt))}
								</span>

								<button
									className='products__delete-btn'
									onClick={() => handleDeleteComment(comment.documentId)}
									style={{ marginLeft: 'auto' }}
									disabled={isLoading}
								>
									Delete
								</button>
							</div>
						</li>
					))}
				</ul>
			) : (
				<p className='product__subtitle'>Empty</p>
			)}

			<button
				className='products__edit-btn'
				onClick={() => setIsEditOpen(true)}
			>
				Edit Product
			</button>

			<Modal isModalOpen={isEditOpen} setIsModalOpen={setIsEditOpen}>
				<h2>Edit product</h2>

				<form
					className='form'
					onSubmit={e => {
						e.preventDefault()
						handleSave()
					}}
				>
					<label className='form__label'>
						<span>Name *</span>
						<input
							className='form__input'
							value={form.name ?? ''}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({ ...form, name: e.target.value })
							}
						/>
					</label>

					<label className='form__label'>
						<span>Image URL *</span>
						<input
							className='form__input'
							value={form.imageUrl ?? ''}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({ ...form, imageUrl: e.target.value })
							}
						/>
					</label>

					{form.imageUrl?.trim() && (
						<img
							src={form.imageUrl}
							alt='preview'
							style={{ maxWidth: '100%', borderRadius: 8 }}
							onError={e => {
								;(e.currentTarget as HTMLImageElement).style.display = 'none'
							}}
						/>
					)}

					<label className='form__label'>
						<span>Count *</span>
						<input
							className='form__input'
							type='number'
							min={0}
							value={form.count ?? 0}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({ ...form, count: Number(e.target.value) })
							}
						/>
					</label>

					<label className='form__label'>
						<span>Weight, kg *</span>
						<input
							className='form__input'
							type='number'
							min={0}
							value={form.weight ?? 0}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({ ...form, weight: Number(e.target.value) })
							}
						/>
					</label>

					<label className='form__label'>
						<span>Width, cm *</span>
						<input
							className='form__input'
							type='number'
							min={0}
							value={form.size.width ?? 0}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({
									...form,
									size: { ...form.size, width: Number(e.target.value) },
								})
							}
						/>
					</label>

					<label className='form__label'>
						<span>Height, cm *</span>
						<input
							className='form__input'
							type='number'
							min={0}
							value={form.size.height ?? 0}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setForm({
									...form,
									size: { ...form.size, height: Number(e.target.value) },
								})
							}
						/>
					</label>

					<div className='form__buttons'>
						<button
							type='button'
							className='products__delete-btn'
							onClick={() => setIsEditOpen(false)}
						>
							Cancel
						</button>

						<button
							type='submit'
							className='products__create-btn'
							disabled={!isValid || submitting}
						>
							{submitting ? 'Saving…' : 'Save'}
						</button>
					</div>
				</form>
			</Modal>
		</section>
	)
}

export default ProductInfo
