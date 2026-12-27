// Генерирует public/movies.json из src/data/movies.js,
// чтобы fetch("/movies.json") в App.jsx брал те же данные (единый источник — movies.js).
import { writeFileSync } from "node:fs";
import { movies } from "../src/data/movies.js";
writeFileSync(new URL("../public/movies.json", import.meta.url), JSON.stringify(movies, null, 2));
console.log(`public/movies.json: ${movies.length} movies`);
