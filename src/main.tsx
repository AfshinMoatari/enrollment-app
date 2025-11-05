import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'
import { App } from './App'
import { ThemeProvider } from './hooks/useTheme'

const rootElement = document.getElementById('root') as HTMLElement
ReactDOM.createRoot(rootElement).render(
	<React.StrictMode>
		<ThemeProvider>
			<App />
		</ThemeProvider>
	</React.StrictMode>
)
