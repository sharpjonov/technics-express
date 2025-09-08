const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

const technics = [
  {
    id: 1,
    name: "HP Victus 15",
    brand: "HP",
    category: "laptop",
    price: 950,
    image: "https://placehold.co/300x200?text=HP+Victus+15",
    description:
      "Игровой ноутбук с Ryzen 5, RTX 3050 и экраном 15.6'' Full HD.",
  },
  {
    id: 2,
    name: "Samsung Galaxy A25",
    brand: "Samsung",
    category: "smartphone",
    price: 320,
    image: "https://placehold.co/300x200?text=Galaxy+A25",
    description: "Смартфон с Super AMOLED дисплеем и аккумулятором 5000 мАч.",
  },
  {
    id: 3,
    name: "Acer K240YB",
    brand: "Acer",
    category: "monitor",
    price: 250,
    image: "https://placehold.co/300x200?text=Acer+K240YB",
    description: "23.8-дюймовый Full HD монитор с частотой обновления 75 Гц.",
  },
  {
    id: 4,
    name: "Apple iPad 10.2 (2022)",
    brand: "Apple",
    category: "tablet",
    price: 420,
    image: "https://placehold.co/300x200?text=iPad+2022",
    description: "Планшет Apple с дисплеем Retina и iPadOS.",
  },
  {
    id: 5,
    name: "HyperX Alloy Origins",
    brand: "HyperX",
    category: "keyboard",
    price: 80,
    image: "https://placehold.co/300x200?text=HyperX+Keyboard",
    description: "Игровая механическая клавиатура с RGB-подсветкой.",
  },
  {
    id: 6,
    name: "Logitech G502 Hero",
    brand: "Logitech",
    category: "mouse",
    price: 45,
    image: "https://placehold.co/300x200?text=Logitech+G502",
    description: "Игровая мышь с настраиваемыми кнопками и подсветкой.",
  },
  {
    id: 7,
    name: "Asus TUF Gaming F15",
    brand: "Asus",
    category: "laptop",
    price: 1200,
    image: "https://placehold.co/300x200?text=Asus+TUF+F15",
    description: "Мощный игровой ноутбук с i7 и RTX 3060.",
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "headphones",
    price: 350,
    image: "https://placehold.co/300x200?text=Sony+WH-1000XM5",
    description: "Наушники с активным шумоподавлением и премиальным звуком.",
  },
  {
    id: 9,
    name: "Apple Watch SE (2nd Gen)",
    brand: "Apple",
    category: "smartwatch",
    price: 250,
    image: "https://placehold.co/300x200?text=Apple+Watch+SE",
    description: "Умные часы с фитнес-трекером и уведомлениями.",
  },
  {
    id: 10,
    name: "LG UHD 50UQ75006LF",
    brand: "LG",
    category: "tv",
    price: 699,
    image: "https://placehold.co/300x200?text=LG+50UQ75006LF",
    description: "50-дюймовый 4K UHD телевизор с функцией Smart TV.",
  },
];

app.get("/", (req, res) => {
  res.json(technics);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
