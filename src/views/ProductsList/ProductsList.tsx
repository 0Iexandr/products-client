import './ProductList.scss'

import { deleteProductsThunk } from '../../redux/operations/productsThunk'
import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import { selectSortedProducts } from '../../redux/sort/selectors'
import type { AppDispatch } from '../../redux/store'

import Modal from '../../components/Modal/Modal'

type ProductItem = {
	documentId: string
	name: string
	imageUrl: string
	count: number
}

const ProductsList = () => {
	const dispatch = useDispatch<AppDispatch>()

	const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
	const [selectedId, setSelectedId] = useState<string | null>(null)

	const sortedProducts = useSelector(selectSortedProducts) as ProductItem[]

	const selectedProduct =
		sortedProducts.find(product => product.documentId === selectedId) || null

	return (
		<section>
			<ul className='products__list'>
				{sortedProducts.map(
					({ name, imageUrl, documentId, count }: ProductItem) => {
						return (
							<li
								className='products__item'
								key={documentId}
								style={{ color: '#fff' }}
							>
								<a href={`/${documentId}`} className='products__link'>
									<img
										className='products__img'
										src={imageUrl}
										alt='product avatar'
									/>
									{name} - {count}
								</a>
								<button
									className='products__delete-btn'
									onClick={() => {
										setSelectedId(documentId)
										setIsModalOpen(true)
									}}
								>
									Delete
								</button>
								<Modal
									isModalOpen={isModalOpen}
									setIsModalOpen={setIsModalOpen}
								>
									<h2>
										Are you sure want to delete{' '}
										{selectedProduct?.name ?? 'this product'}?
									</h2>
									<div style={{ display: 'flex', gap: 12 }}>
										<button
											className='products__cancel-btn'
											onClick={() => setIsModalOpen(false)}
										>
											Cancel
										</button>
										<button
											className='products__delete-btn'
											onClick={() => {
												if (!selectedId) return
												dispatch(deleteProductsThunk(selectedId))
												setIsModalOpen(false)
											}}
										>
											Confirm
										</button>
									</div>
								</Modal>
							</li>
						)
					}
				)}
			</ul>
		</section>
	)
}

export default ProductsList
