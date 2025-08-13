import { lazy, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { getProductsThunk } from './redux/operations/productsThunk'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { selectIsProductsLoading } from './redux/products/selectors'
import type { AppDispatch } from './redux/store'

import Layout from './layout/Layout/Layout'
import Loader from './components/Loader/Loader'

const Home = lazy(() => import('./pages/Home/Home'))
const Product = lazy(() => import('./pages/Product/Product'))

function App() {
	const dispatch = useDispatch<AppDispatch>()
	const isLoading = useSelector(selectIsProductsLoading)

	useEffect(() => {
		dispatch(getProductsThunk())
	}, [dispatch])

	if (isLoading) return <Loader />

	return (
		<Layout>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/:productId' element={<Product />} />
				<Route path='*' element={<Home />} />
			</Routes>
		</Layout>
	)
}

export default App
