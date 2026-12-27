// Каркас страницы через композицию: каждая часть передаётся как отдельный prop
function Layout({ header, sidebar, footer, children }) {
  return (
    <div className="playout">
      {header && <header className="playout-header">{header}</header>}
      <div className="playout-body">
        {sidebar && <aside className="playout-sidebar">{sidebar}</aside>}
        <main className="playout-main">{children}</main>
      </div>
      {footer && <footer className="playout-footer">{footer}</footer>}
    </div>
  );
}
export default Layout;
