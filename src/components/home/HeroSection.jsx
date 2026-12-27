import Button from "../common/Button";
// Задание 7. Главный экран: тексты и кнопка настраиваются Props
function HeroSection({ heading, subheading, buttonText, onButtonClick }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>{heading}</h1>
        <p>{subheading}</p>
        <Button text={buttonText} variant="primary" onClick={onButtonClick} />
      </div>
    </section>
  );
}
export default HeroSection;
