# react-poke-ranking


## dependencies

### Bundler
Vite

- vite
- @vitejs/plugin-react-swc (Fast Refresh version)

### DB / API / Auth
Supabase

- @supabase/supabase-js

### Js library / FW
React 18

- react (v.18)
- react dom (v.18)

### Router
React router & React router dom

- react-router
- react-router-dom

### SEO / Meta tags
React Helmet

- react-helmet-async


### Styles
CSS modules (scoped styles) + SCSS

- sass
- sass-embedded


### Store
Nanostores

- nanostores
- @nanostores/react
- @nanostores/persistent


### Other

SVG icons library
- react-icons

Cookies
- react-cookies

Transitions
- framer-motion

Eslint (installed by default with react + vite)
- eslint
- @eslint/js
- eslint-plugin-react-hooks
- eslint-plugin-react-refresh



## Supabase 

URL : https://supabase.com/ 

1. 新アカウントを作る (無料)

2. 新プロジェクトを作る

3. AUTHの準備<br>
Authentication > Sign In / Providers > Confirm email = false

5. URL & ANON KEY<br>
`SUPABASE_URL` : Project Settings > Data API > API Settings > URL<br>
`SUPABASE_ANON_KEY` : Project Settings > API Keys > anon / public

5. `.env` ファイルを追加
```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=○○○○○○○○○○○○○○○○○○○○○○○○
```