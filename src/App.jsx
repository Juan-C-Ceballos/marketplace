import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './components/pages/Home';
import ProductsList from './components/pages/ProductsList';
import UserProfile from './components/pages/UserProfile';

const App = () => {

  return (
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductsList />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>
      </Routes>
  )
};

export default App;
