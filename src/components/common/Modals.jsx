import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react'
import { modal } from '@/stores/modal.js'
import { AnimatePresence } from 'framer-motion';
import ModalLogin from '@/components/modals/ModalLogin.jsx'
import ModalPokemon from '@/components/modals/ModalPokemon.jsx'


export default function Modals() {
	const $modal = useStore(modal)
	return (
		<AnimatePresence>
		{ $modal === 'login' && <ModalLogin /> }
		{ $modal === 'pokemon' && <ModalPokemon /> }
		</AnimatePresence>
	);
}