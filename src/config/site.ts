import chromeMountain from "@/assets/chrome-mountain.jpg";
import mountainPath from "@/assets/mountain-path.jpg";
import { tiers } from "@/config/pricing";

export const siteConfig = {
  brand: "ВЕРШИНА",
  author: "ZARGAROV",
  telegramUrl: "https://telegram.me/+BV_uXHwGpNBjN2Yy",
  images: {
    mountain: chromeMountain,
    path: mountainPath,
  },
  navigation: [
    { id: "gates", number: "01", label: "Врата" },
    { id: "mechanism", number: "02", label: "Механизм" },
    { id: "results", number: "03", label: "Результаты" },
    { id: "system", number: "04", label: "Система" },
    { id: "community", number: "05", label: "За пределами обучения" },
    { id: "pricing", number: "06", label: "Тарифы" },
    { id: "calculator", number: "07", label: "Цель" },
    { id: "value", number: "08", label: "Ценность" },
    { id: "decision", number: "09", label: "Решение" },
    { id: "epilogue", number: "10", label: "Эпилог" },
  ],
  mechanism: [
    {
      number: "01",
      title: "Регистрация",
      text: "Знакомство с моделью и подготовка к работе с партнёрской программой.",
      shape: "document",
    },
    {
      number: "02",
      title: "Партнёрская ссылка",
      text: "Получение персональной ссылки для привлечения клиентов.",
      shape: "link",
    },
    {
      number: "03",
      title: "Привлечение клиентов",
      text: "Работа с потенциальными клиентами, использование обучающих материалов и готовых сценариев коммуникации.",
      shape: "people",
    },
    {
      number: "04",
      title: "Комиссия от банка",
      text: "Получение партнёрского вознаграждения при выполнении условий программы.",
      shape: "commission",
    },
  ],
  results: [
    {
      number: "01",
      name: "Глеб",
      age: "19 лет",
      amount: "160 000 ₽",
      label: "в первый месяц",
      text: "Пришёл с долгами и без опыта удалённой работы. Начал осваивать арбитраж на РКО и получил свой первый серьёзный результат.",
      image: "/faq-portrait.jpg",
    },
    {
      number: "02",
      name: "Рома",
      age: "20 лет",
      amount: "77 000 ₽",
      label: "стабильный результат",
      text: "Работал на складе Wildberries, пробовал себя в трейдинге и дизайне. Постепенно нашёл направление, в котором начал развиваться и получать результаты.",
      image: "/roma.jpg",
    },
    {
      number: "03",
      name: "Никита",
      age: "23 года",
      amount: "120 000 ₽",
      label: "в месяц",
      text: "Пробовал различные направления заработка. В арбитраже на РКО нашёл направление, в котором смог сосредоточиться на системной работе и развитии.",
      image: "/nikita.jpg",
    },
    {
      number: "04",
      name: "Дима",
      age: "15 лет",
      amount: "55 000 ₽",
      label: "первый результат",
      text: "Начал с нуля и постепенно освоил последовательность действий. Этот результат стал для него первым шагом в новом направлении.",
      image: "/dima.jpg",
    },
  ],
  system: [
    {
      number: "01",
      title: "Знания",
      subtitle: "Разберись в модели от А до Я.",
      text: "Обучающие видео, основы РКО, партнёрские программы, инструкции и последовательность действий.",
    },
    {
      number: "02",
      title: "Инструменты",
      subtitle: "Не нужно создавать всё с нуля.",
      text: "Скрипты, материалы, партнёрские офферы, актуальные связки и практические инструкции.",
    },
    {
      number: "03",
      title: "Окружение",
      subtitle: "Ты не остаёшься один на один с системой.",
      text: "Закрытое сообщество, обмен опытом, общение и поддержка участников.",
    },
    {
      number: "04",
      title: "Наставничество",
      subtitle: "Когда нужно больше, чем просто обучение.",
      text: "Индивидуальные разборы, персональная стратегия, созвоны и сопровождение в рамках выбранного тарифа.",
    },
  ],
  tiers,
  calculator: {
    defaultReward: 60000,
    defaultGoal: 300000,
    goals: [
      { id: "phone", label: "Смартфон", amount: 100000 },
      { id: "laptop", label: "Ноутбук", amount: 150000 },
      { id: "car", label: "Автомобиль", amount: 1500000 },
      { id: "travel", label: "Путешествие", amount: 300000 },
      { id: "capital", label: "Первый капитал", amount: 500000 },
      { id: "custom", label: "Своя цель", amount: 300000 },
    ],
  },
  value: [
    { number: "01", title: "Знания", text: "Помогают понять модель и последовательность действий." },
    { number: "02", title: "Инструменты", text: "Помогают применять знания на практике." },
    { number: "03", title: "Окружение", text: "Позволяет обмениваться опытом с другими участниками." },
    { number: "04", title: "Наставничество", text: "Даёт обратную связь и помогает корректировать действия в рамках выбранного тарифа." },
  ],
} as const;

export type ChapterId = (typeof siteConfig.navigation)[number]["id"];
