import './Modal.scss'

import type { FC, ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
	children: ReactNode
	isModalOpen: boolean
	setIsModalOpen: (v: boolean) => void
}

const Modal: FC<ModalProps> = ({ children, isModalOpen, setIsModalOpen }) => {
	const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
		if (e.target === e.currentTarget) {
			setIsModalOpen(false)
		}
	}

	return createPortal(
		<div
			className={`modal ${isModalOpen ? 'open' : ''}`}
			onClick={handleBackdropClick}
		>
			<div className={`modal__content ${isModalOpen ? 'open' : ''}`}>
				{children}
			</div>
		</div>,
		document.querySelector('#modal') as HTMLElement
	)
}

export default Modal
