import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
		react()
	],
	css: {
		preprocessorOptions: {
			scss: {
				api: "modern-compiler",
				additionalData: `
					@use "@/assets/mixins.scss" as *;
				`,
			}
		}
	},
  resolve: {
    alias: [
			{ find: '@', replacement: `${__dirname}/src`}
		]
  }
})
