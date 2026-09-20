import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import store from './store/store'
import { Provider } from 'react-redux'
import { BrowserRouter as Router } from 'react-router-dom'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

  // The Provider component from react-redux is used to make the Redux store available to the entire application. 
  <Provider store={store}> 

    <StrictMode>
      <App />
    </StrictMode>,

  </Provider>
)
