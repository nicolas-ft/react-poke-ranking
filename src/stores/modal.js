import { atom } from 'nanostores';
export const modal = atom('');

export function openModal(modalId) {
	document.documentElement.classList.add('has-modal');
	modal.set(modalId)
}

export function closeModal() {
	document.documentElement.classList.remove('has-modal');
	modal.set('')
}

export function switchModal(modalId){
	if(modal.get() !== ''){
		modal.set(modalId)
	}else{
		openModal(modalId);
	}
}