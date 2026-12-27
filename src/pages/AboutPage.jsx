import { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";

function AboutPage() {
  useEffect(() => {
    document.title = "MovieHub — About";
  }, []);

  return (
    <Container maxWidth="800px">
      <section>
        <SectionHeader title="О проекте" subtitle="Учебный онлайн-кинотеатр на React" align="left" />
        <div className="prose">
          <p>MovieHub — учебный сайт онлайн-кинотеатра. Здесь можно искать фильмы, фильтровать их по жанру, сортировать, смотреть подробную информацию и собирать избранное.</p>
          <p>Проект развивался по домашним заданиям: Props, useState, useEffect, Context API и React Router. Тема, вход и избранное сохраняются в браузере.</p>
          <p><Link to="/movies" className="btn btn-primary">Перейти в каталог</Link></p>
          <p><Link to="/performance">Демонстрация оптимизации рендеров (Homework 9)</Link></p>
        </div>
      </section>
    </Container>
  );
}
export default AboutPage;
