import { Link } from "react-router"
import { Helmet } from 'react-helmet-async'
import { useStore } from '@nanostores/react'
import { lang } from '@/stores/lang.js'

const i18n = {
	title: {
		ja: 'ポケモン<br>フルスタック React アプリ',
		en: 'Pokemon<br>Full-Stack React App'
	}
}


export default function Home() {

const $lang = useStore(lang)

	return (
		<>
			<Helmet>
				<title>{i18n.title[$lang].replaceAll('<br>', ' ')}</title>
				<meta name="description" content="top page" />
			</Helmet>
			<section>
				<h1 dangerouslySetInnerHTML={{ __html: i18n.title[$lang] }}></h1>

				<section>
					<h2>About this site</h2>

				</section>

				{/* <br />
				<Link to="/pokemons/">ポケモン一覧</Link> */}

				{/* <br />
				<Link to="/about/">ポケモン一ランキングについて</Link> */}

			</section>
		</>
	);
}