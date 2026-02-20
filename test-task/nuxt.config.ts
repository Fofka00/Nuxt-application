import tsconfigPaths from 'vite-tsconfig-paths'

export default defineNuxtConfig({
  vite: {
    plugins: [tsconfigPaths()]
  },
  css: ['~/assets/styles/main.scss'] 
})
