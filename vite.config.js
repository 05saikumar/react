import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import { createHash } from 'crypto';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

// globalThis.crypto = {
//   ...globalThis.crypto,
//   hash: (alg) => createHash(alg),
// }