import { defineConfig } from 'vite'

// Two pages: the homepage (with the privacy policy) and the /beta/ campaign.
export default defineConfig({
  build: {
    rollupOptions: {
      input: { main: 'index.html', beta: 'beta/index.html' },
    },
  },
})
