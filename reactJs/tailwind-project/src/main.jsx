import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CardProvider } from './context/CardContext.jsx'
// import { ProductProvider } from './context/ProductContext.jsx'
import { UserProvider } from './context/UserContext.jsx'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ProductProvider>
      <App />
    </ProductProvider> */}
    {/* <BrowserRouter> */}
      <CardProvider>
        <App/>
      </CardProvider>
    {/* </BrowserRouter> */}
  </StrictMode>,
)
