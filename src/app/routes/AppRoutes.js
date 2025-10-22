import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import RegisterModule from "../pages/register/RegisterModule";

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route>
          <Route path="/*" element={<RegisterModule />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
