import 'primereact/resources/themes/lara-light-blue/theme.css'
import 'primereact/resources/themes/lara-light-blue/theme.css'
import 'primeicons/primeicons.css'

import { createRoot } from 'react-dom/client'
import './index.css'
import './css/style.css'
import App from './App.jsx'
import { applyTheme, getStoredTheme } from './utils/theme.js'

applyTheme(getStoredTheme())

createRoot(document.getElementById('root')).render(
      <App />
)
