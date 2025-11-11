import { Link } from "react-router"
import { Helmet } from 'react-helmet-async'
import React, { useState, useEffect } from 'react'
import PokemonList from '@/components/pokemons/List.jsx'
import pokemons from '@/data/pokemons.json'
import { useStore } from '@nanostores/react'
import { lang } from '@/stores/lang.js'

const i18n = {
	title: {
		ja: 'ポケモン一覧',
		en: 'POKEMONS LIST'
	}
}

export default function Pokemons() {

	const $lang = useStore(lang)

	return (
		<>
			<Helmet>
				<title>{i18n.title[$lang]}</title>
				<meta name="description" content="ポケモン一覧ページ" />
			</Helmet>

			<section>
				<h1>{i18n.title[$lang]}</h1>
				<PokemonList pokemons={pokemons} />
			</section>
		</>
	);
}