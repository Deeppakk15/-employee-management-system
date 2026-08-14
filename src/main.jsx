import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from './context/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
/* <Datacontext> */
<AuthContext>
    <BrowserRouter>
    <App/>
    </BrowserRouter>
    </AuthContext>
/* // </Datacontext> */
  
)
