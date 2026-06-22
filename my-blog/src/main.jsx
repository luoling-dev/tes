import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { router } from './routes/router.jsx'
import { ReducedMotionProvider } from './hooks/ReducedMotionProvider.jsx'
import { ThemeProvider } from './hooks/ThemeProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ReducedMotionProvider>
        <RouterProvider router={router} />
      </ReducedMotionProvider>
    </ThemeProvider>
  </StrictMode>
)
