const poster = (seed) => `https://picsum.photos/seed/${seed}/400/600`;
export const movies = [
  { id: 1, title: "Interstellar", description: "Группа астронавтов отправляется через червоточину в поисках новой планеты для человечества.", imageUrl: poster("interstellar"), rating: 4.8, reviewsCount: 1245, genre: "Sci-Fi", year: 2014, price: 0 },
  { id: 2, title: "Inception", description: "Вор, способный проникать в сны, получает задание внедрить идею в чужое сознание.", imageUrl: poster("inception"), rating: 4.7, reviewsCount: 1102, genre: "Sci-Fi", year: 2010, price: 2.99 },
  { id: 3, title: "The Dark Knight", description: "Бэтмен вступает в схватку с Джокером, который погружает Готэм в хаос.", imageUrl: poster("darkknight"), rating: 4.9, reviewsCount: 1890, genre: "Action", year: 2008, price: 3.99 },
  { id: 4, title: "The Shawshank Redemption", description: "Банкир, несправедливо осуждённый на пожизненное, находит надежду в тюрьме Шоушенк.", imageUrl: poster("shawshank"), rating: 4.9, reviewsCount: 2010, genre: "Drama", year: 1994, price: 1.99 },
  { id: 5, title: "The Hangover", description: "Трое друзей просыпаются после мальчишника в Вегасе и не помнят, куда пропал жених.", imageUrl: poster("hangover"), rating: 4.1, reviewsCount: 760, genre: "Comedy", year: 2009, price: 0 },
  { id: 6, title: "The Conjuring", description: "Исследователи паранормального помогают семье, чей дом населён злой силой.", imageUrl: poster("conjuring"), rating: 4.3, reviewsCount: 934, genre: "Horror", year: 2013, price: 2.49 },
];
export const categories = ["All", "Action", "Comedy", "Drama", "Horror", "Sci-Fi"];
export const navItems = [
  { id: 1, label: "Home", link: "#home" },
  { id: 2, label: "Movies", link: "#movies" },
  { id: 3, label: "Genres", link: "#genres" },
  { id: 4, label: "About", link: "#about" },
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
