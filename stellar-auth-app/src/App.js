import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import PasswordSetup from './components/auth/PasswordSetup';
import ForgetPassword from './components/auth/ForgetPassword';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ProductList from './components/products/ProductList';
import Header from './components/layout/Header';

function App() {
  // Debug useEffect
  React.useEffect(() => {
    console.log('App mounted - checking environment:');
    console.log('NODE_ENV:', process.env.NODE_ENV);
    console.log('Public URL:', process.env.PUBLIC_URL);
  }, []);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/set-password/:token" element={<PasswordSetup />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/products" element={
          <ProtectedRoute>
            <ProductList />
          </ProtectedRoute>
        } />
        
        {/* Debug Route */}
        <Route path="/debug" element={
          <div style={{ padding: '20px' }}>
            <h1>Debug Information</h1>
            <h2>LocalStorage Contents:</h2>
            <pre>{JSON.stringify(localStorage, null, 2)}</pre>
            <h2>Environment:</h2>
            <pre>{JSON.stringify({
              NODE_ENV: process.env.NODE_ENV,
              PUBLIC_URL: process.env.PUBLIC_URL
            }, null, 2)}</pre>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;