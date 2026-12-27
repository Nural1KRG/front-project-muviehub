import { Link } from "react-router-dom";
import Logo from "./Logo";
// Задание 15. copyrightText — строка, socialLinks — массив объектов (.map())
function Footer({ copyrightText, socialLinks }) {
  return (
    <footer className="footer" id="about">
      <Logo src="/logo.svg" altText="MovieHub" width={150} height={40} />
      <div className="social">
        {socialLinks.map((s) => (
          <a key={s.platform} href={s.url} aria-label={s.platform}>{s.icon}</a>
        ))}
      </div>
      <Link to="/performance" className="footer-link">Performance demo</Link>
      <small>{copyrightText}</small>
    </footer>
  );
}
export default Footer;
