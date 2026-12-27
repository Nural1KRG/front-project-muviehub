import { createContext, useContext, useState } from "react";

const ToggleContext = createContext(null);

function useToggle() {
  const context = useContext(ToggleContext);
  if (!context) throw new Error("Toggle.Button и Toggle.Content нужно использовать внутри <Toggle>");
  return context;
}

// Compound component: Toggle хранит состояние «показано / скрыто»
function Toggle({ defaultOpen = false, children }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const toggle = () => setIsOpen((prev) => !prev);
  return <ToggleContext.Provider value={{ isOpen, toggle }}>{children}</ToggleContext.Provider>;
}

function ToggleButton({ children }) {
  const { isOpen, toggle } = useToggle();
  return (
    <button className="btn btn-secondary" onClick={toggle} aria-expanded={isOpen}>
      {children}
    </button>
  );
}

function ToggleContent({ children }) {
  const { isOpen } = useToggle();
  return isOpen ? <div className="ptoggle-content">{children}</div> : null;
}

Toggle.Button = ToggleButton;
Toggle.Content = ToggleContent;
export default Toggle;
