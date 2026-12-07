import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddEcv from './pages/AddEcv.jsx'
import LoginPage from './pages/LoginPage.jsx'
import Clients from './pages/Clients.jsx'
import AddClient from './pages/AddClient.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/add" element={<AddEcv />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/add-client" element={<AddClient />} />
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
