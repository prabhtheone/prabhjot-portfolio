import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
// Custom root domain (prabhtheone.me): base must be '/'.
export default defineConfig({base:'/',plugins:[react()]})
