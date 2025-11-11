import React, { useState, useEffect } from 'react';
import Modal from '@/components/parts/Modal.jsx'
import { useStore } from '@nanostores/react'
import { closeModal } from '@/stores/modal.js'
import { pokemon } from '@/stores/pokemon.js'
import { lang } from '@/stores/lang.js'


const delimiter = {
	en: ', ',
	ja: '、'
}

export default function ModalPokemon() {
	const $pokemon = useStore(pokemon)
	const $lang = useStore(lang)
	console.log($pokemon)
	const handleCloseModal = () => {
		closeModal()
	}

	return (
		<Modal onCloseClick={handleCloseModal} onBackdropClick={handleCloseModal}>
			<>

				{ `No. ${$pokemon.id} : ${$pokemon.names[$lang]}` }<br />
				<p>Types :
				{$pokemon.types.map((type, i) => (
					<span key={`${$pokemon.id}-${type[$lang]}`}>{i > 0 && delimiter[$lang]}{ type[$lang] }</span>
				))}
				</p>
				<img src={$pokemon.sprites.gif} alt={$pokemon.names[$lang]} />
				<p>Desc :<br />
				{ $pokemon.descriptions[$lang] }
				</p>
			</>
		</Modal>
	);
}
