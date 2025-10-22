import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from 'Pages/register/Login';


const RegisterRouting = () => {
  return (
    <Routes>
      <Route>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default RegisterRouting;
export { RegisterRouting };
