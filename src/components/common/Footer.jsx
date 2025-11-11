import { NavLink, Link } from "react-router";
import styles from './footer.module.scss';
import { useStore } from '@nanostores/react'
import { lang, setEn, setJa } from '@/stores/lang.js'

const i18n = {
	nav: {
		list: {
			en: 'POKEMONS LIST',
			ja: 'ポケモン一覧'
		}
	}
}


export default function Footer() {
	const $lang = useStore(lang)

	return (
		<footer className={styles.footer}>
			<p>
				{ $lang === 'ja' && <button onClick={setEn}>ENGLISH</button>}
				{ $lang === 'en' && <button onClick={setJa}>日本語</button>}
			</p>
		</footer>
	);
}