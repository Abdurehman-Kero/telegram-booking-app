import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// update this file with this infromation please :Blocked request. This host ("unprefixal-alberto-semihostilely.ngrok-free.dev") is not allowed.
// To allow this host, add "unprefixal-alberto-semihostilely.ngrok-free.dev" to `server.allowedHosts` in vite.config.js.
//based on the error message you provided, it seems that the host "unprefixal-alberto-semihostilely.ngrok-free.dev" is not allowed in your Vite configuration. To fix this issue, you need to update your vite.config.js file to include this host in the `server.allowedHosts` array.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["unprefixal-alberto-semihostilely.ngrok-free.dev"]
  }
})
