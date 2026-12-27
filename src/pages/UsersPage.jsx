import { useState, useMemo, useEffect } from "react";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import UserList from "../components/UserList";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function UsersPage() {
  const { data: users, loading, error, refetch } = useFetch(USERS_URL);
  const [search, setSearch] = useState("");
  const [company, setCompany] = useState("All");
  const debouncedSearch = useDebounce(search, 500); // поиск применяется через 500 мс после последнего символа  

  useEffect(() => {
    document.title = "MovieHub — Users";
  }, []);

  // Поиск и фильтр работают на уже загруженных данных: новых запросов к API нет
  const companies = useMemo(() => (users ? [...new Set(users.map((u) => u.company.name))].sort() : []), [users]);
  const filteredUsers = useMemo(() => {
    if (!users) return [];
    const query = debouncedSearch.trim().toLowerCase();
    return users.filter(
      (u) => u.name.toLowerCase().includes(query) && (company === "All" || u.company.name === company)
    );
  }, [users, debouncedSearch, company]);

  let content;
  if (loading) {
    content = <p className="status"><span className="spinner" aria-hidden="true" />Загрузка...</p>;
  } else if (error) {
    content = (
      <div className="empty-page">
        <p>{error}</p>
        <Button text="Повторить запрос" variant="primary" onClick={refetch} />
      </div>
    );
  } else {
    content = (
      <>
        <div className="toolbar">
          <div className="search">
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск по имени..." aria-label="Поиск по имени" />
          </div>
          <label className="sort">
            <span>Компания</span>
            <select value={company} onChange={(e) => setCompany(e.target.value)}>
              <option value="All">Все компании</option>
              {companies.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <Button text="Очистить поиск" variant="outline" onClick={() => setSearch("")} />
          <Button text="Повторить запрос" variant="secondary" onClick={refetch} />
        </div>
        {filteredUsers.length === 0 ? (
          <p className="status">Пользователи не найдены</p>
        ) : (
          <UserList users={filteredUsers} />
        )}
      </>
    );
  }

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader title="Пользователи" subtitle="Каталог пользователей из jsonplaceholder.typicode.com" align="left" />
        {content}
      </section>
    </Container>
  );
}
export default UsersPage;
