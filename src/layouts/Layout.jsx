import { Outlet } from 'react-router-dom'
import Header from '@/components/common/Header.jsx'
import Footer from '@/components/common/Footer.jsx'
import Modals from '@/components/common/Modals.jsx'
import { useLocation } from 'react-router-dom';

export default function Layout() {
	const location = useLocation()
	console.log(location)
  return (
		<>
			<Header />
			<article>
				<Outlet />
			</article>
			<Footer />
			<Modals />
		</>
  );
};