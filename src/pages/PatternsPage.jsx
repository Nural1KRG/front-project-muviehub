import { useState, useEffect } from "react";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import Card from "../patterns/Card";
import Button from "../patterns/Button";
import Modal from "../patterns/Modal";
import Layout from "../patterns/Layout";
import Tabs from "../patterns/Tabs";
import Toggle from "../patterns/Toggle";
import Accordion from "../patterns/Accordion";
import DataLoader from "../patterns/DataLoader";
import withLoading from "../patterns/withLoading";
import { movies } from "../data/movies";

// Функции загрузки лежат вне компонента: у них постоянная ссылка, DataLoader не перезапускает запрос лишний раз
const loadMovies = () => new Promise((resolve) => setTimeout(() => resolve(movies.slice(0, 5)), 1000));
const loadWithError = () => new Promise((_, reject) => setTimeout(() => reject(new Error("Сервер недоступен")), 1000));

// Обычный компонент и его версия с HOC withLoading
function MovieTitles({ movies: items }) {
  return (
    <ul className="plist">
      {items.map((m) => (
        <li key={m.id}>{m.title} ({m.year})</li>
      ))}
    </ul>
  );
}
const MovieTitlesWithLoading = withLoading(MovieTitles);

function PatternsPage() {
  const [clicks, setClicks] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shouldFail, setShouldFail] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    document.title = "MovieHub — Patterns";
  }, []);

  // «Загрузка» для демонстрации HOC: через 1,5 секунды isLoading становится false
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [reloadKey]);

  return (
    <Container maxWidth="1000px">
      <section className="patterns">
        <SectionHeader title="Паттерны компонентов" subtitle="Homework 12: Advanced Component Patterns" align="left" />

        <h2>Card</h2>
        <div className="pgrid">
          <Card title="Маленькая" size="small">Текст внутри карточки</Card>
          <Card title="Средняя" size="medium"><Button variant="secondary">Кнопка внутри</Button></Card>
          <Card title="Большая" size="large"><p>Карточка не зависит от содержимого.</p></Card>
        </div>

        <h2>Button</h2>
        <div className="prow">
          <Button variant="primary" onClick={() => setClicks(clicks + 1)}>Primary: {clicks}</Button>
          <Button variant="secondary" onClick={() => setClicks(0)}>Secondary: сброс</Button>
          <Button variant="danger" onClick={() => setClicks(clicks + 10)}>Danger: +10</Button>
          <Button disabled>Disabled</Button>
        </div>

        <h2>Modal</h2>
        <Button onClick={() => setIsModalOpen(true)}>Открыть окно</Button>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h3>Содержимое задаёт родитель</h3>
          <p>Закрыть можно кнопкой или кликом по затемнению.</p>
          <Button variant="danger" onClick={() => setIsModalOpen(false)}>Закрыть</Button>
        </Modal>

        <h2>Layout</h2>
        <Layout
          header={<strong>Header</strong>}
          sidebar={<span>Sidebar</span>}
          footer={<small>Footer</small>}
        >
          Основное содержимое (children)
        </Layout>

        <h2>Tabs (Compound Components)</h2>
        <Tabs defaultTab="info">
          <Tabs.List>
            <Tabs.Tab id="info">Описание</Tabs.Tab>
            <Tabs.Tab id="cast">Актёры</Tabs.Tab>
            <Tabs.Tab id="reviews">Отзывы</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="info">Панель «Описание»</Tabs.Panel>
          <Tabs.Panel id="cast">Панель «Актёры»</Tabs.Panel>
          <Tabs.Panel id="reviews">Панель «Отзывы»</Tabs.Panel>
        </Tabs>

        <h2>Toggle (Compound Components)</h2>
        <Toggle>
          <Toggle.Button>Показать / скрыть</Toggle.Button>
          <Toggle.Content>Этот текст появляется и исчезает.</Toggle.Content>
        </Toggle>

        <h2>Accordion</h2>
        <div className="pgrid">
          <div>
            <p>Режим single (открыт один пункт)</p>
            <Accordion type="single">
              <Accordion.Item id="a1"><Accordion.Title>Что такое MovieHub?</Accordion.Title><Accordion.Content>Сайт онлайн-кинотеатра.</Accordion.Content></Accordion.Item>
              <Accordion.Item id="a2"><Accordion.Title>Как добавить в избранное?</Accordion.Title><Accordion.Content>Нажмите ♡ на карточке фильма.</Accordion.Content></Accordion.Item>
              <Accordion.Item id="a3"><Accordion.Title>Нужна ли регистрация?</Accordion.Title><Accordion.Content>Только для профиля.</Accordion.Content></Accordion.Item>
            </Accordion>
          </div>
          <div>
            <p>Режим multiple (можно открыть несколько)</p>
            <Accordion type="multiple">
              <Accordion.Item id="b1"><Accordion.Title>Жанры</Accordion.Title><Accordion.Content>Боевик, комедия, драма.</Accordion.Content></Accordion.Item>
              <Accordion.Item id="b2"><Accordion.Title>Рейтинг</Accordion.Title><Accordion.Content>От 0 до 5 звёзд.</Accordion.Content></Accordion.Item>
              <Accordion.Item id="b3"><Accordion.Title>Поиск</Accordion.Title><Accordion.Content>По названию фильма.</Accordion.Content></Accordion.Item>
            </Accordion>
          </div>
        </div>

        <h2>DataLoader (Render Props)</h2>
        <div className="prow">
          <Button variant={shouldFail ? "danger" : "secondary"} onClick={() => setShouldFail(!shouldFail)}>
            {shouldFail ? "Режим: ошибка" : "Режим: успех"} (нажмите, чтобы переключить)
          </Button>
        </div>
        <DataLoader loadData={shouldFail ? loadWithError : loadMovies}>
          {({ data, loading, error }) => {
            if (loading) return <p className="status">Загрузка...</p>;
            if (error) return <p className="form-error">Ошибка: {error}</p>;
            return <MovieTitles movies={data} />;
          }}
        </DataLoader>

        <h2>withLoading (HOC)</h2>
        <div className="prow">
          <Button variant="secondary" onClick={() => setReloadKey(reloadKey + 1)}>Загрузить заново</Button>
        </div>
        <MovieTitlesWithLoading isLoading={isLoading} movies={movies.slice(5, 10)} />
      </section>
    </Container>
  );
}
export default PatternsPage;
