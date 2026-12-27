
function Navigation({ navItems }) {
  return (
    <nav className="nav">
      {navItems.map((item) => (
        <a key={item.id} href={item.link}>{item.label}</a>
      ))}
    </nav>
  );
}
export default Navigation;
