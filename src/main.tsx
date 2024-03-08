import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AppHeader } from './components/appHeader.tsx'
import { AppFooter } from './components/appFooter.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppHeader/>
    <App />
    <AppFooter/>
  </React.StrictMode>,
)
