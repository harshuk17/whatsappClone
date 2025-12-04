import ReactDom from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
// import Routing_App from './POC/Routing_App.jsx'
// import { fromJSON } from 'postcss'
import AuthWrapper from './components/AuthWrapper.jsx'

ReactDom.createRoot(document.getElementById('root')).render(
    <AuthWrapper>
        <BrowserRouter>
             <App />
        </BrowserRouter>
    </AuthWrapper>
)
