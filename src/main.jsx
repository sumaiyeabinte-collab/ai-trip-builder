import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import createTrip from './create-trip/index.jsx'
import CreateTrip from './create-trip/index.jsx'
import Header from './components/ui/custom/Header.jsx'

import Footer from './components/ui/custom/Footer.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Header /><App /><Footer /></>
  },
  {
    path: '/create-trip',
    element: <><Header /><CreateTrip /><Footer /></>
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
