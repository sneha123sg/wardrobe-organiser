import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Wardrobe from "./pages/Wardrobe";

function PrivateLayout() {
  const { token, checking } = useAuth();
  if (checking) 
    return <div className="loading">Opening your wardrobe...</div>;
  return token ? <Layout /> : <Navigate to="/login" replace />;
}

export default function App() {
  const { token } = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={token ? <Navigate to="/" /> : <Auth mode="login" />}
      />
      <Route
        path="/register"
        element={token ? <Navigate to="/" /> : <Auth mode="register" />}
      />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/wardrobe" element={<Wardrobe />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
