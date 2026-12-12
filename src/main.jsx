import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { CartProvider } from 'react-use-cart'
import './index.css'
import { AllData } from './Data/AllData'
import Layout from './Layout'
import HomePage from './Pages/HomePage'
import ProductPage from './Products/ProductPage'
import DetailsPage from './Details/DetailsPage'
import CartPage from './Cart/CartPage'
import ContactPage from './Pages/ContactPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'product', element: <ProductPage /> },
      { path: 'details/:id', element: <DetailsPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <h2 className="text-center py-5">404 – Page not found</h2> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <AllData>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </AllData>
)
