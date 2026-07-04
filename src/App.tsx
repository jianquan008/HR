import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';

const EmployeeListPage = React.lazy(() => import('./pages/EmployeeListPage'));

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/employees" replace />} />
          <Route
            path="employees"
            element={
              <React.Suspense fallback={<div>加载中...</div>}>
                <EmployeeListPage />
              </React.Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
