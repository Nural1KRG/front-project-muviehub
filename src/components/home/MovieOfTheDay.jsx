import { useState, useEffect } from "react";
import Button from "../common/Button";

const OFFER_SECONDS = 10 * 60 - 1; // 09:59

// Lab 4 · Задание 6. Баннер «Фильм дня» с обратным отсчётом.
function MovieOfTheDay({ movie, onDetails }) {
  // timeLeft — сколько секунд осталось; каждую секунду уменьшается, и на экране меняется таймер
  const [timeLeft, setTimeLeft] = useState(OFFER_SECONDS);

  // Один раз при монтировании ([]) запускаем интервал; cleanup (clearInterval) останавливает его при размонтировании
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <aside className="motd">
      <img src={movie.imageUrl} alt={movie.title} />
      <div className="motd-text">
        <h3>🔥 Movie of the Day: {movie.title}</h3>
        <p>{movie.description}</p>
        <p className="countdown">
          {timeLeft > 0 ? <>Offer ends in: <strong>{mm}:{ss}</strong></> : "Offer ended"}
        </p>
      </div>
      <Button text="Подробнее" variant="primary" isDisabled={timeLeft === 0} onClick={onDetails} />
    </aside>
  );
}
export default MovieOfTheDay;
