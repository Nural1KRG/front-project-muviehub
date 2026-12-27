import { useState, useEffect } from "react";

// Lab 4 · Задание 14. Полоска прогресса прокрутки сверху страницы.
function ScrollProgress() {
  // progress — процент прокрутки (0–100); при изменении перерисовывается ширина полоски
  const [progress, setProgress] = useState(0);

  // Запускается один раз ([]), подписывается на scroll, cleanup снимает подписку
  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-progress" role="progressbar" aria-label="Прогресс прокрутки" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${progress}%` }} />
    </div>
  );
}
export default ScrollProgress;
