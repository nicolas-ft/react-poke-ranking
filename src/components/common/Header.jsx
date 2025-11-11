import { NavLink, Link } from "react-router"
import React, { useState, useEffect } from 'react'
import { onAuthStateChange } from '@/auth/Auth.js'
import { IoMenuSharp, IoReorderFourOutline, IoLockOpen, IoPerson } from "react-icons/io5"
import pokemonLogo from "@/assets/images/pokemon_logo.svg"
import styles from './header.module.scss'
import { openModal } from '@/stores/modal.js'
import pokeball from "@/assets/images/poke-ball.png"
import loginLogo from "@/assets/images/basement-key.png"
// import loginLogo from "@/assets/images/basement-key.png"
// import profileLogo from "@/assets/images/assault-vest.png"
// import profileLogo from "@/assets/images/reveal-glass.png"
// import profileLogo from "@/assets/images/journal.png"
import profileLogo from "@/assets/images/pass.png"
export default function Header() {

	const openLoginModal = () => {
		openModal('login')
	}

	const [isLoggedIn, setIsLoggedIn] = useState(null);

	useEffect(() => {
		const authListener = onAuthStateChange((event, session) => {
			setIsLoggedIn(session?.user ? true : false);
		});
		return () => {
			authListener?.data?.subscription.unsubscribe()
		}
	}, []);

	return (
		<header className={styles.header}>
			<div className={styles.headerInner}>

			<h1 className={styles.title}>
				<Link to="/">
					<img src={pokemonLogo} alt="ポケモン" />
				</Link>
			</h1>

			<ul>
				<li>
			{isLoggedIn === true ? (

				<Link to="/profile/" className={styles.button}>
					<img src={profileLogo} alt="プロファイル" width="64" />
				</Link>

			) : isLoggedIn === false ? (

				<button className={styles.button} onClick={openLoginModal}>
					<img src={profileLogo} alt="プロファイル" width="64" />
				</button>

			) : <></> }
				</li>


				<li>
					<Link to="/pokemons/" className={styles.button}>
						<img src={pokeball} alt="ポケモン" width="32" />
					</Link>
				</li>

				</ul>
			</div>
		</header>
	);
}