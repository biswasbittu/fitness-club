import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {  RouterProvider } from "react-router";
import "../firebase_temp/firebase.config.js";
import './index.css'

import router from './routes/router.jsx';
import AuthProvider from './context/AuthProvider.jsx';

createRoot(document.getElementById('root')).render( 
    <AuthProvider>
<RouterProvider router={router}/>,
    </AuthProvider>
 )
