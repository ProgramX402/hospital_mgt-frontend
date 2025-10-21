import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './AuthContext'; // ⬅️ Make sure this is imported
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider> {/* ⬅️ The key step to provide global state */}
      <App />
    </AuthProvider>
  </React.StrictMode>,
);