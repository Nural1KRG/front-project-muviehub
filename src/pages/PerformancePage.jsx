import { useState, useEffect } from "react";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import CatalogDemo from "../performance/CatalogDemo";
import BigListDemo from "../performance/BigListDemo";

// Homework 9: демонстрация React.memo, useCallback и useMemo. Отдельная страница, остальной MovieHub не затронут.
function PerformancePage() {
  const [tab, setTab] = useState("catalog");

  useEffect(() => {
    document.title = "MovieHub — Performance";
  }, []);

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader
          title="Оптимизация рендеров"
          subtitle="Откройте консоль браузера (F12 → Console) и сравните режимы «без оптимизации» и «с оптимизацией»"
          align="left"
        />
        <div className="tabs">
          <button className={tab === "catalog" ? "tab active" : "tab"} onClick={() => setTab("catalog")}>Каталог фильмов</button>
          <button className={tab === "big" ? "tab active" : "tab"} onClick={() => setTab("big")}>1000 фильмов</button>
        </div>
        {tab === "catalog" ? <CatalogDemo /> : <BigListDemo />}
      </section>
    </Container>
  );
}
export default PerformancePage;
