import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './components/theme-provider'
import { UserProvider } from './context/UserContext'
import { ProductProvider } from './context/ProductContext'
import { CartProvider } from './context/CartContext'

export const server = "https://ecommerce-2026-server.onrender.com";

export const categories = [
  "Smartphone",
  "Laptop",
  "T-shirt",
  "Refigerator",
  "Headphones",
  "Watch",
  "Shoes",
  "Camera",
  "Tablet",
  "Television",
  "Sofa",
  "Bed",
  "Microwave",
  "Air Conditioner",
  "Washing Machine",
  "Books",
  "Jewelry",
  "Toys",
  "Makeup",
  "Kitchenware",
  "Gaming Console",
  "Fitness Equipment",
  "Groceries",
  "Bags",
  "Accessories",
  "Furniture",
  "Stationery",
  "Car Accessories",
  "Motorcycle Accessories",
  "Sporting Goods",
  "Home Decor",
  "Healthcare Products",
  "Office Supplies",
  "Pet Supplies",
  "Power Tools",
  "Gardening Tools", 
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <UserProvider>
        <ProductProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </ProductProvider>
      </UserProvider>
    </ThemeProvider>
  </StrictMode>,
)
