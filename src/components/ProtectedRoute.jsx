import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Пускает только авторизованных (isAuthenticated из существующего AuthContext).
// Гостя отправляет на /login и запоминает, куда он шёл, в state.from — LoginPage вернёт его обратно.
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  return children ?? <Outlet />;
}
export default ProtectedRoute;
