import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '../layouts/RootLayout'

const Home = lazy(() => import('../pages/Home/Home'))
const Origin = lazy(() => import('../pages/Origin/Origin'))
const Customs = lazy(() => import('../pages/Customs/Customs'))
const Zongzi = lazy(() => import('../pages/Zongzi/Zongzi'))
const Poetry = lazy(() => import('../pages/Poetry/Poetry'))
const Games = lazy(() => import('../pages/Games/Games'))
const Blessings = lazy(() => import('../pages/Blessings/Blessings'))
const Regions = lazy(() => import('../pages/Regions/Regions'))
const NotFound = lazy(() => import('../pages/NotFound'))

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'origin', element: <Origin /> },
      { path: 'customs', element: <Customs /> },
      { path: 'zongzi', element: <Zongzi /> },
      { path: 'regions', element: <Regions /> },
      { path: 'poetry', element: <Poetry /> },
      { path: 'games', element: <Games /> },
      { path: 'blessings', element: <Blessings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
