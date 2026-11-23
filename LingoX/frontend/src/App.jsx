import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* For unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />

      <Route path="/auth" element={<AuthPage />} />
    </Routes>
  )
}

export default App;