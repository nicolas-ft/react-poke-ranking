import { Link } from "react-router"
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
	return (
		<>
			<Helmet>
				<title>Pokemon・ランキン</title>
				<meta name="description" content="This is the top page." />
			</Helmet>
			<section>
				<h1>Oups! 404</h1>

				<br />
				<Link to="/">TOP</Link>
			</section>
		</>
	);
}