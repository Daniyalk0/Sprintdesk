import { lazy, Suspense } from "react";
// import { Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AuthInitializer from "./features/auth/AuthInitializer";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import PublicRoute from "./features/auth/PublicRoute";

const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const BoardPage = lazy(() => import("./pages/BoardPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));

import { Navigate, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <>
      <AuthInitializer />

      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/board" element={<BoardPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
