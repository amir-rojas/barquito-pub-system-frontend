import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@/shared/components/ThemeProvider'
import { QueryProvider } from '@/shared/providers/QueryProvider'
import { ErrorBoundary } from '@/shared/components/ErrorBoundary'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark">
      <QueryProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </QueryProvider>
    </ThemeProvider>
  </StrictMode>,
)
