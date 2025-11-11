import styles from './modal.module.scss';
import { motion } from 'framer-motion';
import closeLogo from "@/assets/images/poison-barb.png"

export default function Modal({ onBackdropClick, onCloseClick, children }) {
	
	return (
		<motion.div 
			className={`${styles.modal} modal`}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
		>
			<div 
				className={styles.container}
			>

				<button className={styles.close} onClick={onCloseClick}>
					<span>×</span>
				</button>

				<div className={styles.inner}>

					<div className={styles.contents}>

					{children}

					</div>

				</div>
			</div>

			<button className={styles.backdrop} onClick={onBackdropClick}></button>
		</motion.div>

	);
}
