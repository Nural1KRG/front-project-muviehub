import { createContext, useContext, useMemo } from "react";
import useFetch from "../hooks/useFetch";
import { endpoints } from "../services/api";

const ProductsContext = createContext(null);
const NO_PRODUCTS = []; // постоянная ссылка, пока данные не загружены

// Каталог загружается один раз и используется на всех страницах: главная, каталог, детали
export function ProductsProvider({ children }) {
  const { data, loading, error, refetch } = useFetch(endpoints.products);
  const products = Array.isArray(data) ? data : NO_PRODUCTS;

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
      refetch,
      // id из URL — строка, поэтому сравниваем как строки
      getProductById: (id) => products.find((p) => String(p.id) === String(id)),
    }),
    [products, loading, error, refetch]
  );
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error("useProducts must be used inside <ProductsProvider>");
  return context;
}
