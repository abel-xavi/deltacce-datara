import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import DataraRoutes from './datara/routes/DataraRoutes';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/datara/*" element={<DataraRoutes />} />
        <Route path="*" element={<Navigate to="/datara" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
