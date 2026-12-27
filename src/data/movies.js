const poster = (seed) => `https://picsum.photos/seed/${seed}/400/600`;
export const movies = [
  { id: 1, title: "Interstellar", description: "Группа астронавтов отправляется через червоточину в поисках новой планеты для человечества.", imageUrl: poster("interstellar"), rating: 4.8, reviewsCount: 1245, genre: "Sci-Fi", year: 2014, price: 0 },
  { id: 2, title: "Inception", description: "Вор, способный проникать в сны, получает задание внедрить идею в чужое сознание.", imageUrl: poster("inception"), rating: 4.7, reviewsCount: 1102, genre: "Sci-Fi", year: 2010, price: 2.99 },
  { id: 3, title: "The Dark Knight", description: "Бэтмен вступает в схватку с Джокером, который погружает Готэм в хаос.", imageUrl: poster("darkknight"), rating: 4.9, reviewsCount: 1890, genre: "Action", year: 2008, price: 3.99 },
  { id: 4, title: "The Shawshank Redemption", description: "Банкир, несправедливо осуждённый на пожизненное, находит надежду в тюрьме Шоушенк.", imageUrl: poster("shawshank"), rating: 4.9, reviewsCount: 2010, genre: "Drama", year: 1994, price: 1.99 },
  { id: 5, title: "The Hangover", description: "Трое друзей просыпаются после мальчишника в Вегасе и не помнят, куда пропал жених.", imageUrl: poster("hangover"), rating: 4.1, reviewsCount: 760, genre: "Comedy", year: 2009, price: 0 },
  { id: 6, title: "The Conjuring", description: "Исследователи паранормального помогают семье, чей дом населён злой силой.", imageUrl: poster("conjuring"), rating: 4.3, reviewsCount: 934, genre: "Horror", year: 2013, price: 2.49 },
  // --- Lab 3: добавлено ещё 12 фильмов, чтобы Pagination (6 на страницу) была заметна ---
  { id: 7, title: "Mad Max: Fury Road", description: "Беглая воительница и Макс пересекают пустошь, спасаясь от армии тирана Несмертного Джо.", imageUrl: poster("madmax"), rating: 4.5, reviewsCount: 880, genre: "Action", year: 2015, price: 2.49 },
  { id: 8, title: "Gladiator", description: "Преданный генерал становится гладиатором и мстит императору, уничтожившему его семью.", imageUrl: poster("gladiator"), rating: 4.6, reviewsCount: 1320, genre: "Action", year: 2000, price: 1.99 },
  { id: 9, title: "John Wick", description: "Бывший киллер возвращается в мир преступников ради мести за любимого пса.", imageUrl: poster("johnwick"), rating: 4.4, reviewsCount: 1015, genre: "Action", year: 2014, price: 2.99 },
  { id: 10, title: "Superbad", description: "Два школьных друга пытаются раздобыть алкоголь для вечеринки и влипают в приключения.", imageUrl: poster("superbad"), rating: 4.0, reviewsCount: 540, genre: "Comedy", year: 2007, price: 0 },
  { id: 11, title: "Groundhog Day", description: "Телеведущий застревает в одном и том же дне и постепенно меняется сам.", imageUrl: poster("groundhog"), rating: 4.5, reviewsCount: 970, genre: "Comedy", year: 1993, price: 1.49 },
  { id: 12, title: "Forrest Gump", description: "Простодушный Форрест случайно оказывается свидетелем главных событий американской истории.", imageUrl: poster("forrest"), rating: 4.8, reviewsCount: 1760, genre: "Drama", year: 1994, price: 1.99 },
  { id: 13, title: "Parasite", description: "Бедная семья обманом устраивается на работу в дом богачей, и всё выходит из-под контроля.", imageUrl: poster("parasite"), rating: 4.7, reviewsCount: 1430, genre: "Drama", year: 2019, price: 3.49 },
  { id: 14, title: "Whiplash", description: "Молодой барабанщик борется за место в оркестре под началом жестокого наставника.", imageUrl: poster("whiplash"), rating: 4.6, reviewsCount: 860, genre: "Drama", year: 2014, price: 2.49 },
  { id: 15, title: "Get Out", description: "Чернокожий фотограф приезжает к родителям девушки и понимает: что-то здесь не так.", imageUrl: poster("getout"), rating: 4.3, reviewsCount: 820, genre: "Horror", year: 2017, price: 2.99 },
  { id: 16, title: "A Quiet Place", description: "Семья выживает в мире, где любой звук привлекает смертельно опасных существ.", imageUrl: poster("quietplace"), rating: 4.2, reviewsCount: 790, genre: "Horror", year: 2018, price: 2.49 },
  { id: 17, title: "The Matrix", description: "Хакер узнаёт, что привычный мир — симуляция, и присоединяется к восстанию против машин.", imageUrl: poster("matrix"), rating: 4.7, reviewsCount: 1680, genre: "Sci-Fi", year: 1999, price: 1.99 },
  { id: 18, title: "Arrival", description: "Лингвистка пытается понять язык пришельцев, прилетевших на Землю на загадочных кораблях.", imageUrl: poster("arrival"), rating: 4.4, reviewsCount: 705, genre: "Sci-Fi", year: 2016, price: 2.49 },
  // --- Homework 9: ещё 4 фильма, чтобы в каталоге было больше 20 ---
  { id: 19, title: "Avengers: Endgame", description: "Мстители собираются в последний раз, чтобы исправить катастрофу, уничтожившую половину жизни во Вселенной.", imageUrl: poster("endgame"), rating: 4.6, reviewsCount: 1890, genre: "Action", year: 2019, price: 3.49 },
  { id: 20, title: "Shrek", description: "Огр спасает принцессу из башни, чтобы вернуть себе болото, и находит неожиданных друзей.", imageUrl: poster("shrek"), rating: 4.3, reviewsCount: 1210, genre: "Comedy", year: 2001, price: 1.49 },
  { id: 21, title: "The Shining", description: "Писатель принимает работу зимнего смотрителя уединённого отеля, и дом начинает сводить его с ума.", imageUrl: poster("shining"), rating: 4.4, reviewsCount: 930, genre: "Horror", year: 1980, price: 1.99 },
  { id: 22, title: "Dune", description: "Наследник знатного рода оказывается на опасной пустынной планете, от которой зависит судьба империи.", imageUrl: poster("dune"), rating: 4.5, reviewsCount: 1150, genre: "Sci-Fi", year: 2021, price: 3.49 },
];
export const genreColors = { Action: "red", Horror: "red", Comedy: "yellow", Drama: "yellow", "Sci-Fi": "green" };
export const categories = ["All", "Action", "Comedy", "Drama", "Horror", "Sci-Fi"];
export const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
  { id: 4, label: "О проекте", link: "/about" },
  { id: 5, label: "Пользователи", link: "/users" },
  { id: 6, label: "Задачи", link: "/tasks" },
  { id: 6, label: "Производительность", link: "/performance" },
];
export const stats = [
  { id: 1, title: "Movies", value: "10,000+", change: 12, isPositive: true },
  { id: 2, title: "TV Shows", value: "2,500+", change: 5, isPositive: true },
  { id: 3, title: "Users", value: "1.2M", change: 3, isPositive: false },
  { id: 4, title: "Average Rating", value: "4.8", change: 1, isPositive: true },
];
export const socialLinks = [
  { platform: "Instagram", url: "#", icon: "IG" },
  { platform: "YouTube", url: "#", icon: "YT" },
  { platform: "Telegram", url: "#", icon: "TG" },
];
