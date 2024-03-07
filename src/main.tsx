import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { Footer } from 'antd/es/layout/layout'
import { AppHeader } from './components/appHeader.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppHeader/>
    <App />
    <Footer style={{ textAlign: 'center', marginTop: 'auto'}}>
        Blue Ocean Garments and Safety Supply Inc ©{new Date().getFullYear()}
    </Footer>
  </React.StrictMode>,
)
