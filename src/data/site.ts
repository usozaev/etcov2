const img = (name: string) => `/images/${name}.webp`;

export const contacts = {
  email: 'info@system-ko.ru',
  phone: '+7 495 921 49 69',
  phoneHref: 'tel:+74959214969',
  address: 'Москва, БЦ «Токмаков», пер. Токмаков, д. 5, стр. 1, этаж 5–6',
};

export const nav = [
  { to: '/', label: 'Главная', preview: img('samara3') },
  { to: '/projects', label: 'Проекты', preview: img('perm4') },
  { to: '/team', label: 'Команда', preview: img('tumen5') },
  { to: '/#contacts', label: 'Контакты', preview: img('arhangelsk') },
];

export const heroSlides = [
  { src: img('samara3'), caption: 'Межвузовский кампус, Самара' },
  { src: img('arhangelsk'), caption: 'Кампус «Арктическая звезда», Архангельск' },
  { src: img('tumen5'), caption: 'Межуниверситетский кампус, Тюмень' },
  { src: img('perm4'), caption: 'Межвузовский кампус, Пермь' },
];

export const about = {
  lead: 'Мы ведём проект весь срок концессии: структурируем, строим, эксплуатируем и передаём объект государству.',
  text: 'Частная инвестиционная компания в составе АФК «Система». Работаем с регионами и ВЭБ.РФ, на каждом этапе привлекаем компании группы: «Эталон», Sitronics Group, МТС, «Медси».',
};

/** Модель BOT/BOOT: четыре фазы жизненного цикла концессии */
export const lifecycle = ['Создание', 'Владение', 'Эксплуатация', 'Передача'];

export const stats = [
  { icon: 'money', value: 160, suffix: '+', unit: 'млрд ₽', label: 'инвестиций в проекты с нашим участием' },
  { icon: 'area', value: 637, suffix: '', unit: 'тыс. м²', label: 'общая площадь объектов' },
  { icon: 'people', value: 18000, suffix: '+', unit: 'мест', label: 'для студентов и исследователей' },
  { icon: 'time', value: 22, suffix: ',5', unit: 'года', label: 'самый длинный срок концессии' },
] as const;

export const services = [
  { icon: 'invest', title: 'Инвестиции', text: 'Собственный и привлечённый капитал на всех этапах проекта.' },
  { icon: 'study', title: 'Предпроектная подготовка', text: 'Финансовая модель, условия финансирования, оценка рисков.' },
  { icon: 'bank', title: 'Финансирование', text: 'Акционерное и долговое финансирование по международным стандартам.' },
  { icon: 'compass', title: 'Технический консалтинг', text: 'Инженерные и проектные решения, технический надзор.' },
  { icon: 'build', title: 'Девелопмент', text: 'Строительство «под ключ» вместе с прилегающей территорией.' },
  { icon: 'gear', title: 'Эксплуатация', text: 'Управление объектом и сервисы на весь срок соглашения.' },
] as const;

export const stages = [
  { title: 'Подготовка', text: 'Определяем потребность, цели и ожидаемый результат. Анализируем рынок и риски.' },
  { title: 'Финансирование', text: 'Готовим конкурсную документацию и привлекаем капитал.' },
  { title: 'Соглашение', text: 'Согласовываем условия и подписываем концессионное соглашение.' },
  { title: 'Строительство', text: 'Проектируем и создаём объект в срок.' },
  { title: 'Эксплуатация', text: 'Обслуживаем объект на протяжении всего срока концессии.' },
  { title: 'Передача', text: 'Возвращаем объект публичной стороне и оцениваем результат.' },
];

export const partners = ['АФК «Система»', 'Группа «Эталон»', 'Sitronics Group', 'МТС', 'Cosmos Hotel Group', 'Медси', 'ВЭБ.РФ', 'Сколково'];

export const gallery = [
  { src: img('perm1'), caption: 'Пермь' },
  { src: img('samara4'), caption: 'Самара' },
  { src: img('tumen2'), caption: 'Тюмень' },
  { src: img('arhangelsk3'), caption: 'Архангельск' },
  { src: img('shibai_4'), caption: 'Лагерь «Шифа»' },
  { src: img('samara7'), caption: 'Самара' },
  { src: img('bychiha_3'), caption: 'Хабаровский край' },
  { src: img('tumen4'), caption: 'Тюмень' },
  { src: img('perm3'), caption: 'Пермь' },
];

/** Сноска к карте: офис компании */
export const office = { key: 'moscow', label: 'Офис в Москве' };
