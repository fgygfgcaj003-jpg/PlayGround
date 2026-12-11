import { defineConfig } from 'vite'

export default defineConfig({
  preview: {
    allowedHosts: ['localhost', '127.0.0.1', '.omgithub.com'],
  },
})
