
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { Toaster } from 'react-hot-toast'

import { ThemeProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>

        <Toaster position="bottom-right" 
        reverseOrder={false}
         toastOptions={{duration: 3000}} />
       <App />
      
    </AuthProvider>
    </ThemeProvider>
  </StrictMode>
)
