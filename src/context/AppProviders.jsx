import { ToastProvider } from "./ToastContext";
import { ThemeProvider } from "./ThemeContext";
import { AuthProvider } from "./AuthContext";
import { FavoritesProvider } from "./FavoritesContext";
import { CartProvider } from "./CartContext";
import { ProductsProvider } from "./ProductsContext";

// Все провайдеры в одном месте. Порядок важен: Toast нужен Favorites и Cart, поэтому он снаружи.
function AppProviders({ children }) {
  return (
    <ToastProvider>
      <ThemeProvider>
        <AuthProvider>
          <FavoritesProvider>
            <CartProvider>
              <ProductsProvider>{children}</ProductsProvider>
            </CartProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </ToastProvider>
  );
}
export default AppProviders;
