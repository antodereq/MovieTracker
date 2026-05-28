import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
//  POPRAWNIE: Importuje eksport domyślny
import ThemeProvider from './features/theme/ThemeContext.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
// import { AppProvider } from '@reduxjs/toolkit/query/react'
import { AppProvider } from './app/providers.jsx'
import { ErrorBoundary } from './shared/components/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AppProvider>
        <App/>
      </AppProvider>
    </ErrorBoundary>
  </StrictMode>
)
