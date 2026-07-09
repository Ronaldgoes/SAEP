import { Navigate, Route, Routes } from "react-router-dom";
import CadastroVeiculo from "./pages/CadastroVeiculo";
import Login from "./pages/Login";
import Principal from "./pages/Principal";
import Disponibilidade from "./pages/Disponibilidade";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/principal"
        element={
          <RequireAuth>
            <Principal />
          </RequireAuth>
        }
      />
      <Route
        path="/veiculos"
        element={
          <RequireAuth>
            <CadastroVeiculo />
          </RequireAuth>
        }
      />
      <Route
        path="/disponibilidade"
        element={
          <RequireAuth>
            <Disponibilidade />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
