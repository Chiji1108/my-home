import { defineConfig } from 'cf/config'

// No Worker code: Vite builds a single page, and Workers' static assets
// serve it.
export default defineConfig({
  worker: {
    name: 'my-home',
    compatibilityDate: '2026-11-01',
    // The site is home.chiji.tech alone; its workers.dev address would only
    // show the same page twice.
    workersDev: false,
    domains: ['home.chiji.tech'],
  },
})
