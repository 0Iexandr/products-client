import './ProductCreation.scss'

import { useState, type ChangeEvent, type SyntheticEvent } from 'react'
import { createProduct } from '../../services/productsAPI'
import { useDispatch } from 'react-redux'
import { getProductsThunk } from '../../redux/operations/productsThunk'
import type { AppDispatch } from '../../redux/store'

import Modal from '../../components/Modal/Modal'
import Sort from '../../components/Sort/Sort'

type FormDataState = {
	imageUrl: string
	name: string
	count: number
	size: { width: number; height: number }
	weight: number
}

const ProductCreation = () => {
	const dispatch = useDispatch<AppDispatch>()
	const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
	const [formData, setFormData] = useState<FormDataState>({
		imageUrl: '',
		name: '',
		count: 0,
		size: { width: 0, height: 0 },
		weight: 0,
	})
	const [submitting, setSubmitting] = useState<boolean>(false)
	const [error, setError] = useState<string | null>(null)

	const isValid =
		formData.name.trim().length > 0 &&
		formData.imageUrl.trim().length > 0 &&
		Number.isFinite(formData.weight) &&
		Number.isFinite(formData.count) &&
		Number.isFinite(formData.size.width) &&
		Number.isFinite(formData.size.height) &&
		formData.count > 0 &&
		formData.size.width > 0 &&
		formData.size.height > 0

	const resetForm = () =>
		setFormData({
			imageUrl: '',
			name: '',
			count: 0,
			size: { width: 0, height: 0 },
			weight: 0,
		})

	const handleConfirm = async (): Promise<void> => {
		if (!isValid) {
			setError('Please fill in all required fields correctly.')
			return
		}

		try {
			setSubmitting(true)
			setError(null)
			await createProduct(formData)
			await dispatch(getProductsThunk())
			setIsModalOpen(false)
			resetForm()
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : 'Failed to create product')
		} finally {
			setSubmitting(false)
		}
	}

	return (
		<section className='product__creation'>
			<button
				className='products__create-btn'
				onClick={() => {
					setError(null)
					setIsModalOpen(true)
				}}
			>
				Create Product
			</button>

			<Sort />

			<Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
				<h2>Add product details</h2>

				<form
					className='form'
					onSubmit={e => {
						e.preventDefault()
						handleConfirm()
					}}
				>
					<label className='form__label'>
						<span>Name *</span>
						<input
							className='form__input'
							value={formData.name}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({ ...formData, name: e.target.value })
							}
							placeholder='Product name'
						/>
					</label>

					<label className='form__label'>
						<span>Image URL *</span>
						<input
							className='form__input'
							value={formData.imageUrl}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({ ...formData, imageUrl: e.target.value })
							}
							placeholder='https://…'
						/>
					</label>

					{formData.imageUrl.trim() && (
						<img
							src={formData.imageUrl}
							alt='preview'
							style={{ maxWidth: '100%', borderRadius: 8 }}
							onError={(e: SyntheticEvent<HTMLImageElement>) => {
								e.currentTarget.style.display = 'none'
							}}
						/>
					)}

					<label className='form__label'>
						<span>Count *</span>
						<input
							className='form__input'
							type='number'
							min={1}
							value={formData.count}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({ ...formData, count: Number(e.target.value) })
							}
							placeholder='0'
						/>
					</label>

					<label className='form__label'>
						<span>Weight, kg *</span>
						<input
							className='form__input'
							type='number'
							min={1}
							value={formData.weight}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({ ...formData, weight: Number(e.target.value) })
							}
							placeholder='10'
						/>
					</label>

					<label className='form__label'>
						<span>Width, cm *</span>
						<input
							className='form__input'
							type='number'
							min={1}
							value={formData.size.width}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({
									...formData,
									size: { ...formData.size, width: Number(e.target.value) },
								})
							}
							placeholder='200'
						/>
					</label>

					<label className='form__label'>
						<span>Height, cm *</span>
						<input
							className='form__input'
							type='number'
							min={1}
							value={formData.size.height}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFormData({
									...formData,
									size: { ...formData.size, height: Number(e.target.value) },
								})
							}
							placeholder='200'
						/>
					</label>

					{error && <p className='form__error'>{error}</p>}

					<div className='form__buttons'>
						<button
							type='button'
							className='products__delete-btn'
							onClick={() => {
								setIsModalOpen(false)
								resetForm()
							}}
						>
							Cancel
						</button>

						<button
							type='submit'
							className='products__create-btn'
							disabled={submitting}
						>
							{submitting ? 'Creating…' : 'Confirm'}
						</button>
					</div>
				</form>
			</Modal>
		</section>
	)
}

export default ProductCreation
