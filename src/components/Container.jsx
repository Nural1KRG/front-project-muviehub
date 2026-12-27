// Задание 14. children — всё, что вложено между <Container> и </Container>
function Container({ children, maxWidth = "1200px" }) {
  return <div className="container" style={{ maxWidth }}>{children}</div>;
}
export default Container;
