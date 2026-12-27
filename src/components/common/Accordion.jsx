import { createContext, useContext, useState } from "react";

const AccordionContext = createContext(null);
const ItemContext = createContext(null);

function useAccordion() {
  const context = useContext(AccordionContext);
  const itemId = useContext(ItemContext);
  if (!context || itemId === null) throw new Error("Accordion.Title и Accordion.Content нужно использовать внутри <Accordion.Item>");
  return { ...context, itemId, isOpen: context.openIds.includes(itemId) };
}

// type="single" — открыт один пункт, type="multiple" — можно открыть несколько
function Accordion({ type = "single", children }) {
  const [openIds, setOpenIds] = useState([]);

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id); // закрыть
      return type === "single" ? [id] : [...prev, id]; // открыть
    });
  };

  return (
    <AccordionContext.Provider value={{ openIds, toggleItem }}>
      <div className="ui-accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ id, children }) {
  return (
    <ItemContext.Provider value={id}>
      <div className="ui-accordion-item">{children}</div>
    </ItemContext.Provider>
  );
}

function AccordionTitle({ children }) {
  const { itemId, isOpen, toggleItem } = useAccordion();
  return (
    <button className="ui-accordion-title" onClick={() => toggleItem(itemId)} aria-expanded={isOpen}>
      <span>{children}</span>
      <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
    </button>
  );
}

function AccordionContent({ children }) {
  const { isOpen } = useAccordion();
  return isOpen ? <div className="ui-accordion-content">{children}</div> : null;
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;
export default Accordion;
