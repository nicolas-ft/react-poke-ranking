import React, { useState, useEffect } from 'react'
import { signIn, signUp } from '@/auth/Auth.js'
import Modal from '@/components/parts/Modal.jsx'
import styles from './modalLogin.module.scss';
import { closeModal } from '@/stores/modal.js'

export default function ModalLogin() {

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [nickname, setNickname] = useState('')
	const [partner, setPartner] = useState(1)

	const [pwVisible, setPwVisible] = useState(false)

	const [signUpError, setSignUpError] = useState(null)

	const [flow, setFlow] = useState('login')

	useEffect(() => {
		if(email === '' || password === ''){
			setSignUpError(true)
		}else {
			setSignUpError(false)
		}
	}, [email, password, nickname, partner])

	const handleCloseModal = () => {
		closeModal()
	}

	const handleShowSignUp = () => {
		setFlow('signin')
	}

	const handleShowLogin = () => {
		setFlow('login')
	}

	const handleSignUp = async () => {
		if(email === '' || password === ''){
			setSignUpError(true)
			return 
		}
		const datas = {}
		datas.full_name = nickname !== '' ? nickname : email
		datas.partner = partner
		datas.pokemons = [partner]
		try {
			await signUp(email, password, datas).then(_ => {
				closeModal()
		 })
		} catch (error) {
			console.log(error.code)
			console.error('Sign in failed:', error);
			if(error.code === 'user_already_exists'){
				// suggest to login ?
				// error login ?
			}else {
				// error login ?
			}
		}
	};

	const handleSignIn = async () => {
		try {
			await signIn(email, password).then(_ => {
				closeModal()
		 })
		} catch (error) {
			console.error('Sign in failed:', error);
		}
	};


	return (
		<Modal onCloseClick={handleCloseModal} onBackdropClick={handleCloseModal}>
			<>
			{ flow === 'login' ? (
				<section className={styles.section}>
					<h2 className="pokeTitle">ログイン</h2>

					<div className={styles.block}>
						<h3>メール</h3>
						<p>
							<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
						</p>
					</div>

					<div className={styles.block}>
						<h3>パスワード</h3>
						<p>
							<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
						</p>
					</div>

					<div className={styles.block}>
						<button className={styles.button} onClick={handleSignIn}>ログインする</button>
					</div>

					<footer>
						<p><button onClick={handleShowSignUp}>新規アカウント</button></p>
					</footer>


				</section>

			) : (

				<section className={styles.section}>
					<h2 className="pokeTitle">新規アカウント</h2>

					<div className={styles.block}>
						<h3>メール</h3>
						<p>
							<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
							{(signUpError && email === '') && <span className="error">メールは必要です</span>}
						</p>
					</div>

					<div className={styles.block}>
						<h3>パスワード</h3>
						<p className={styles.pwBlock}>
							{ pwVisible ? (
								<input type="text" value={password} onChange={(e) => setPassword(e.target.value)} />
							) : (
								<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
							)}
							<button onClick={() => {setPwVisible(!pwVisible)}}>
								
							</button>

							{(signUpError && password === '') && <span className="error">パスワードは必要です</span>}
						</p>
					</div>

					<div className={styles.block}>
						<h3>ニックネーム</h3>
						<p>
							<input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} />
						</p>
					</div>


					<div className={styles.block}>
						<h3>相棒</h3>
						<ul className={styles.partner}>
							<li className={partner === 1 ? 'is-current' : ''}>
								<label><input
									checked={partner === 1}
									type="radio"
									onChange={(e) => setPartner(1)}
								/><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" width="96" height="96" /></label>
							</li>
							<li className={partner === 4 ? 'is-current' : ''}>
								<label><input
									checked={partner === 4}
									type="radio"
									onChange={(e) => setPartner(4)}
								/><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" width="96" height="96" /></label>
							</li>
							<li className={partner === 7 ? 'is-current' : ''}>
								<label><input
									checked={partner === 7}
									type="radio"
									onChange={(e) => setPartner(7)}
								/><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" width="96" height="96" /></label>
							</li>
						</ul>
					</div>

					<div className={styles.block}>
						<button className={styles.button} onClick={handleSignUp} disabled={signUpError}>アカウントを作る</button>
					</div>

					<footer>
						<p><button onClick={handleShowLogin}>ログイン</button></p>
					</footer>

				</section>
			)}
			</>
		</Modal>
	);
}
