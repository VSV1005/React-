import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'; 
import HomePage from './HomePage';
import CatalogPage from './CatalogPage';
import ContactsPage from './ContactsPage';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

function App() {
  return (
    <>
      {/* Навигацията стои най-отгоре на абсолютно всяка страница */}
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
      </Routes>
    </>
  );
}

export default App;