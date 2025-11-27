import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/register';
import PrivateRoute from './components/private_route';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<PrivateRoute />}>
      <Route index element={<Home />} />
      </Route>
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
    </Routes>
  );
};

export default App;