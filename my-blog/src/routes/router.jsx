import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '../layouts/RootLayout.jsx'

const Home = lazy(() => import('../pages/Home/Home.jsx'))

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: '*', element: <Home /> },
    ],
  },
])
