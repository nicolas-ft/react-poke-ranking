import React, { useState, useEffect } from 'react';
import PokemonCard from '@/components/pokemons/Card.jsx'
import styles from '@/components/pokemons/pokemons.module.scss';

export default function PokemonList({ pokemons }) {

	return (
		<ul className={styles.list}>
			{pokemons.map((pokemon, i) => (
				<PokemonCard pokemon={pokemon} key={pokemon.name}/>
			))}
		</ul>
	)
}