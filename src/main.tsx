// StrictMode is intentionally not used: the ink engine attaches imperative DOM listeners once.
import {createRoot} from 'react-dom/client'
import './styles/main.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<App/>)
