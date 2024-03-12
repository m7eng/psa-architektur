import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Router } from "react-router-dom";
import App from './App.tsx'
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.css';

import "./General.css"
import "./main.css";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
