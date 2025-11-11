import '@/assets/common.scss'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from '@/layouts/Layout.jsx'

import Account from '@/pages/Account.jsx'
import Home from '@/pages/Home.jsx'
import Pokemons from '@/pages/Pokemons.jsx'
import Profile from '@/pages/Profile.jsx'
import NotFound from '@/pages/NotFound.jsx'

export default function AppRouter() {
	const location = useLocation();
	return (
		<Routes location={location} key={location.pathname}>
			<Route element={ <Layout/> }>
				<Route path="/" element={ <Home /> } />
				<Route path="/profile/" element={ <Profile /> } />
				<Route path="/pokemons/" element={ <Pokemons /> } />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}