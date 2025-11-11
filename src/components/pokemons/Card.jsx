import React, { useState, useEffect } from 'react'
import styles from './pokemons.module.scss'
import { useStore } from '@nanostores/react'
import { lang } from '@/stores/lang.js'
import { setPokemon } from '@/stores/pokemon.js'
import { openModal } from '@/stores/modal.js'
import { onAuthStateChange, updateUserData, getUser } from '@/auth/Auth.js'
// import { onAuthStateChange } from '@/auth/Auth.js'

const i18n = {
	knowMore: {
		en: 'Know More',
		ja: 'もっと知る'
	},
	catch: {
		en: 'Catch it',
		ja: 'ゲットする'
	},
	get: {
		en: 'You got it !',
		ja: 'ゲットしたね！'
	}
}


export default function PokemonCard({ pokemon }) {
	const $lang = useStore(lang)

	const [user, setUser] = useState(null);

	async function fetchUser() {
		const user = await getUser();
		setUser(user);
	}

	// useEffect(() => {
	// 	fetchUser()
	// }, [])

	useEffect(() => {

		const authListener = onAuthStateChange((event, session) => {
			if(session?.user){
				setUser(session?.user);
			} 
			
		});
		return () => {
			authListener?.data?.subscription.unsubscribe()
		}
	}, []);


	// const user

	const showPokemonDesc = () => {
		setPokemon(pokemon)
		openModal('pokemon')
	}


	const votePokemon = async (pokemonId) => {
		// await updateUserData({pokemons: []})

		if(!user){
			openModal('login')
		}
		else{
			if(user.user_metadata.pokemons){
				const catchedPokemons = [...user.user_metadata.pokemons]
				if (!catchedPokemons.includes(pokemonId)) {
					catchedPokemons.push(pokemonId);
				}
				await updateUserData({pokemons: catchedPokemons}).then(_ => {
					fetchUser()
				})

			}else {
				await updateUserData({pokemons: [pokemonId]}).then(_ => {
					fetchUser()
				})
			}
		}
	}


	return (
		<li className={styles.card}>
			{ user?.user_metadata.pokemons.includes(pokemon.id) ? (
			<picture>
				<img src={pokemon.sprites.default} alt="" width="96" height="96"/>
			</picture>
			) : (
			<picture className={styles.hidden}>
				<img src={pokemon.sprites.default} alt="" width="96" height="96"/>
			</picture>
			)}
			<div className={styles['card-desc']}>
			{ user?.user_metadata.pokemons.includes(pokemon.id) ? (
				<div>
					<small>No. {pokemon.id}</small>
					<h3>{pokemon.names[$lang]}</h3>
					<p><button onClick={showPokemonDesc}>{i18n.knowMore[$lang]}</button></p>
				</div>
			) : (
				<div>
					<small>No. {pokemon.id}</small>
					<h3>?????</h3>
					<p><button onClick={() => votePokemon(pokemon.id)}>{i18n.catch[$lang]}</button></p>
				</div>
			)}
			</div>

		</li>
	)
}