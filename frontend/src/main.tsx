
import { createRoot } from 'react-dom/client'
import App from './App'


const root = document.getElementById('root') as HTMLElement
const rootReact = createRoot(root)
rootReact.render(<App />)