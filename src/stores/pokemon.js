import { atom } from 'nanostores';
export const pokemon = atom({});

export function setPokemon(pokemonObject) {
	pokemon.set(pokemonObject)
}

export function resetPokemon() {
	pokemon.set({})
}
