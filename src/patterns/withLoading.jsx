// HOC: принимает компонент и возвращает новый, который при isLoading показывает «Loading...»,
// а после загрузки рисует исходный компонент с остальными props
function withLoading(WrappedComponent) {
  function WithLoading({ isLoading, ...props }) {
    if (isLoading) {
      return <p className="status">Loading...</p>;
    }
    return <WrappedComponent {...props} />;
  }
  WithLoading.displayName = `withLoading(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
  return WithLoading;
}
export default withLoading;
