import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { onAuthStateChange, signOut } from '@/auth/Auth.js';
import { useStore } from '@nanostores/react'
import { lang } from '@/stores/lang.js'
import pokemons from '@/data/pokemons.json'
import { Helmet } from 'react-helmet-async'
import PokemonCard from '@/components/pokemons/Card.jsx'
import styles from '@/components/pokemons/pokemons.module.scss';
const i18n = {
	title: {
		ja: 'プロファイル',
		en: 'Profile'
	}
}


export default function Profile() {
	const [user, setUser] = useState(null);
	const navigate = useNavigate();
	const $lang = useStore(lang)

	useEffect(() => {
		const authListener = onAuthStateChange((event, session) => {
			setUser(session?.user || null);
			console.log(session?.user)
		});

		return () => {
			authListener?.data?.subscription.unsubscribe()
		}
		
	}, []);

	const handleSignOut = async () => {
		 try {
			 await signOut().then(_ => {
					navigate('/');
			 });
		 } catch (error) {
			 console.error('Sign out failed:', error);
		 }
	 };


  return (
		<>
			<Helmet>
				<title>{i18n.title[$lang]}</title>
				<meta name="description" content="profile" />
			</Helmet>

        <section>
					<h1>{i18n.title[$lang]}</h1>
          {user ? (
						<>
							<p>Welcome : {user.user_metadata.full_name}</p>
							<p>Email: {user.email}</p>

							<h2>ゲットしたポケモン：</h2>
							<ul className={styles.list}>
							{user.user_metadata.pokemons.map((pokemon, i) => (
								<DisplayPokemon pokemonId={pokemon} key={`pokemon_no-${pokemon}`}/>
							))}
							</ul>

							<p>
								<button onClick={handleSignOut}>Sign Out</button>
							</p>



						</>
          ) : (
            <p>Not logged in</p>
          )}
        </section>
		</>
  )
}



function DisplayPokemon({ pokemonId }) {
	const $lang = useStore(lang)
	const pokemon = pokemons.find(pkm => pkm.id === pokemonId)
	return (
		<li>
			<PokemonCard pokemon={pokemon} key={`pokemon_no-${pokemonId}`}/>
			{/* {pokemon.names[$lang]} */}
		</li>
	)
}
