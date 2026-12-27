import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import SearchBar from "../components/common/SearchBar";
import Select from "../components/common/Select";
import Button from "../components/common/Button";
import Pagination from "../components/common/Pagination";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import CategoryFilter from "../components/product/CategoryFilter";
import ProductList from "../components/product/ProductList";
import ProductStats from "../components/product/ProductStats";
import { useProducts } from "../context/ProductsContext";
import useProductFilters from "../hooks/useProductFilters";
import usePageTitle from "../hooks/usePageTitle";
import { categories } from "../data/movies";
import { sortOptions } from "../utils/products";

// Каталог: четыре состояния — загрузка, ошибка, пусто (ничего не найдено) и список
function ProductsPage() {
  const { products, loading, error, refetch } = useProducts();
  const filters = useProductFilters(products);
  usePageTitle(`MovieHub — ${filters.category === "All" ? "Фильмы" : filters.category}`);

  let content;
  if (loading) {
    content = <Loader label="Загрузка фильмов..." />;
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={refetch} />;
  } else if (filters.filtered.length === 0) {
    content = (
      <EmptyState message="Ничего не найдено. Измените запрос или жанр.">
        <Button variant="outline" onClick={filters.reset}>Сбросить фильтры</Button>
      </EmptyState>
    );
  } else {
    content = (
      <>
        <ProductStats products={filters.filtered} />
        <ProductList products={filters.items} />
        {filters.totalPages > 1 && (
          <Pagination currentPage={filters.page} totalPages={filters.totalPages} onPageChange={filters.setPage} />
        )}
      </>
    );
  }

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader title="Фильмы" subtitle="Найдите фильм по названию, жанру или рейтингу" align="left" />
        <div className="toolbar">
          <SearchBar value={filters.searchInput} onChange={filters.setSearchInput} />
          <Select label="Сортировка" value={filters.sortBy} onChange={(e) => filters.setSort(e.target.value)} options={sortOptions} />
        </div>
        <CategoryFilter categories={categories} activeCategory={filters.category} onSelect={filters.setCategory} />
        {content}
      </section>
    </Container>
  );
}
export default ProductsPage;
