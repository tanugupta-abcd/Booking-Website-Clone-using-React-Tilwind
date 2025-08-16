// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app'
import { Button } from "@/components/ui/button";
import { StrictMode } from 'react';

createRoot(document.getElementById('root')).render(

   <StrictMode>
     <App/>
   </StrictMode>
    
)
