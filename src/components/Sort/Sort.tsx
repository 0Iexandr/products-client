import './Sort.scss'

import { useDispatch } from 'react-redux'
import { setSort } from '../../redux/sort/sortSlice'
import type { SortKey, SortDir, SortState } from '../../redux/sort/sortSlice'
import type { ChangeEvent } from 'react'
import type { AppDispatch } from '../../redux/store'

const Sort = () => {
	const dispatch = useDispatch<AppDispatch>()

	const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
		const [key, dir] = e.target.value.split(':') as [SortKey, SortDir]
		const payload: SortState = { key, dir }
		dispatch(setSort(payload))
	}

	return (
		<div>
			<select
				onChange={handleChange}
				defaultValue='name_then_count:asc'
				className='sort__select'
			>
				<option value='name_then_count:asc'>Default</option>
				<option value='name:asc'>Name (A→Z)</option>
				<option value='name:desc'>Name (Z→A)</option>
				<option value='count:asc'>Count (Low→High)</option>
				<option value='count:desc'>Count (High→Low)</option>
			</select>
		</div>
	)
}

export default Sort
