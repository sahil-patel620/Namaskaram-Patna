/* 
  Namaskaram Patna - Application Main Entry Point (React SPA Version)
  
  Yeh frontend application ki actual start file hai jo index.html ke root element ko render karti hai.
  Humne isme:
  - `<BrowserRouter>` wrap kiya hai, taaki React SPA client routing successfully run ho ske.
  - `<AppProvider>` context wrap kiya hai, jisse cart/auth variables application level par shared ho ske.
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Router enabling URLs transitions without full page loads */}
    <BrowserRouter>
      {/* AppProvider loading cart and session authentication context state globally */}
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
