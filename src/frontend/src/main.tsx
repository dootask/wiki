import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import { App } from '@/App'
import { DooTaskProvider } from '@/lib/dootask'
import { parsePublicRoute } from '@/lib/embed'
import './styles.css'

const isPublicPage =
  typeof window !== 'undefined' &&
  parsePublicRoute(window.location.pathname) !== null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DooTaskProvider skipHost={isPublicPage}>
      <App />
      <Toaster position="top-center" richColors closeButton />
    </DooTaskProvider>
  </StrictMode>,
)
