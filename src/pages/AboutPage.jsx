import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import Accordion from "../components/common/Accordion";
import usePageTitle from "../hooks/usePageTitle";

function AboutPage() {
  usePageTitle("MovieHub — About");

  return (
    <Container maxWidth="800px">
      <section>
        <SectionHeader title="О проекте" subtitle="Учебный онлайн-кинотеатр на React" align="left" />
        <div className="prose">
          <p>MovieHub — учебный сайт онлайн-кинотеатра. Здесь можно искать фильмы, фильтровать их по жанру, сортировать, смотреть подробную информацию, собирать избранное и покупать билеты через корзину.</p>
          <p>Тема, вход, избранное и корзина сохраняются в браузере: серверной части в проекте нет.</p>
        </div>

        <SectionHeader title="Частые вопросы" subtitle="" align="left" />
        <Accordion type="single">
          <Accordion.Item id="q1">
            <Accordion.Title>Нужна ли регистрация?</Accordion.Title>
            <Accordion.Content>Для просмотра каталога, избранного и корзины — нет. Регистрация нужна, чтобы оформлять заказы и открывать профиль.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="q2">
            <Accordion.Title>Где хранятся мои данные?</Accordion.Title>
            <Accordion.Content>Только в вашем браузере (localStorage). Пароль не хранится: сохраняется его хеш. Это учебная имитация, а не настоящая защита.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="q3">
            <Accordion.Title>Как оформить заказ?</Accordion.Title>
            <Accordion.Content>Добавьте фильмы в корзину, измените количество билетов и нажмите «Оформить заказ». Заказ появится в профиле.</Accordion.Content>
          </Accordion.Item>
        </Accordion>

        <p className="center-row"><Link to="/products" className="btn btn-primary">Перейти в каталог</Link></p>
      </section>
    </Container>
  );
}
export default AboutPage;
