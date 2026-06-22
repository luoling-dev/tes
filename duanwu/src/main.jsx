import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './i18n'
import './index.css'
import { router } from './routes/router.jsx'
import { ReducedMotionProvider } from './context/ReducedMotionProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReducedMotionProvider>
      <RouterProvider router={router} />
    </ReducedMotionProvider>
  </StrictMode>
)
