import { StrictMode } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Appstate from './Context/AppState.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Appstate>
      <App />
    </Appstate>
  </StrictMode>,
)
