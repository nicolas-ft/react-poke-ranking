import { persistentAtom } from '@nanostores/persistent'
import { onSet } from 'nanostores'

export const lang = persistentAtom('lang', 'ja')

onSet(lang, () => {
	document.documentElement.setAttribute('lang', lang.get());
})

export function setEn() {
	lang.set('en')
	document.documentElement.setAttribute('lang', 'en');
}
export function setJa() {
	lang.set('ja')
	document.documentElement.setAttribute('lang', 'ja');
}
