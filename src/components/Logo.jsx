// Задание 2. Картинка логотипа с настраиваемым размером
function Logo({ src, altText, width, height }) {
  return <img className="logo" src={src} alt={altText} width={width} height={height} />;
}
export default Logo;
