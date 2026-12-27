// Lab 3 · Задание 5. Previous / 1 2 3 / Next.
// currentPage хранится в App; переход ограничен диапазоном 1 … totalPages.
function Pagination({ currentPage, totalPages, onPageChange }) {
  const goTo = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="Страницы каталога">
      <button onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
      {pages.map((page) => (
        <button
          key={page}
          className={page === currentPage ? "page active" : "page"}
          onClick={() => goTo(page)}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}
      <button onClick={() => goTo(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
    </nav>
  );
}
export default Pagination;
