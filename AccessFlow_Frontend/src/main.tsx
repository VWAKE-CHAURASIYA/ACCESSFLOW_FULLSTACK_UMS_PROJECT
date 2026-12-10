import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AuthContextProvider from './auth/auth.context.tsx'
import { BrowserRouter } from 'react-router-dom'

//STEP 70: PUT THE AUTHCONTEXTPROVIDER INTO BROWSERTOUTER: WE MUST HAVE TO WRAP THE WHOLE APPLICATION INTO BROWSERROUTER: 
 
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  <AuthContextProvider>
    <App />
  </AuthContextProvider>
  </BrowserRouter>
)
