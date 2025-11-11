import '@/assets/common.scss'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import AppRouter from '@/AppRouter.jsx'

export default function App() {
	return (
		<HelmetProvider>
			<BrowserRouter>
				<AppRouter />
			</BrowserRouter>
		</HelmetProvider>
	);
}