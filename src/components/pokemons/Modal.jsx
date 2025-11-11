import Modal from '@/components/parts/Modal.jsx';

export default function PokemonModal() {

	function modalBackdropClick() {
		console.log('modal backdrop click')
	}

	function modalCloseClick() {
		console.log('modal close button click')
	}

	return (
		<Modal onCloseClick={modalCloseClick} onBackdropClick={modalBackdropClick}>
			aaaa
		</Modal>
	)
}