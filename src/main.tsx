import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'

import __ROUTE__ from '~/constants/route.const.ts'
import HomePage from '~/modules/home/pages'
import NotFoundPage from '~/modules/not-found/pages'

import RootProvider from './provider'
import '~/configs/reset.config.css'
import './global.css'

const router = createBrowserRouter([
  // Not Defined Routes
  { path: '*', element: <NotFoundPage /> },

  { path: __ROUTE__.HOME, element: <HomePage /> },
])

// biome-ignore lint/style/noNonNullAssertion: Init Element by React
createRoot(document.getElementById('root')!).render(
  <RootProvider>
    <RouterProvider router={router} />
  </RootProvider>,
)
