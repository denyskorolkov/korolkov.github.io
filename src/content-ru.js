/* The Russian page, /ru/. Written for the owner of a small Russian-speaking
 * business in Florida who got a short message that Denys helps small
 * companies remove routine. It is not a translation of the English page: it
 * is shorter and starts from the owner's problem.
 * Rules: plain spoken Russian, no corporate words, no em dashes, short
 * paragraphs, no prices, only numbers that are in the Fact-Ledger.
 * Structed AI is a past chapter (CTO, December 2025 to October 2026, F-032),
 * always in the past tense. */

import { SITE } from './content.js';

export const RU_SITE = {
  place: 'Палм-Кост, Флорида'
};

export const RU_NAV = {
  links: [
    { name: 'Карта процессов', href: '#process-map' },
    { name: 'Как это проходит', href: '#how' },
    { name: 'Routine Run', href: '#routine-run' },
    { name: 'Обо мне', href: '#about' }
  ],
  cta: { name: 'Написать', href: '#contact' },
  menuOpen: 'Открыть меню',
  menuClose: 'Закрыть меню'
};

export const RU_HERO = {
  eyebrow: 'Палм-Кост, Флорида',
  background: '/hero-bg.webp',
  status: [
    { label: 'Беру проекты по процессам', href: '#contact', kind: 'looking' },
    { label: 'Пилоты App Clip в Палм-Косте', href: '#routine-run', kind: 'looking' }
  ],
  lead: 'Голова нужна, чтобы решать.',
  rest: 'А не помнить порядок шагов.',
  body:
    'Меня зовут Денис. Я помогаю небольшим компаниям убрать рутину. Беру то, что держится на памяти одного человека, и записываю по шагам, чтобы это работало и без него.',
  primary: { label: 'Что такое карта процессов', href: '#process-map' },
  secondary: { label: 'Написать мне', href: '#contact' }
};

export const RU_HELP = {
  heading: 'Чем я помогаю',
  cards: [
    {
      key: 'shape',
      title: 'Находим, что держится на одном человеке',
      body:
        'Открыть и закрыть точку, принять заказ, выехать к клиенту, сдать отчёт. Вы знаете, как это делается. А что будет, если вы заболеете на неделю?'
    },
    {
      key: 'decisions',
      title: 'Записываем по шагам',
      body:
        'Не в толстую инструкцию, которую никто не откроет. Короткие шаги, которые видно с телефона в нужный момент.'
    },
    {
      key: 'everyone',
      title: 'Передаём в работу',
      body:
        'Одинаковые шаги берёт на себя программа или ИИ. Люди работают по списку. Решения остаются за вами.'
    }
  ]
};

export const RU_PROCESS_MAP = {
  heading: 'Карта процессов',
  body:
    'Карта процессов: одна страница, на которой видно, как в вашем бизнесе работа идёт на самом деле, шаг за шагом. Кто что делает, в каком порядке и где человеку нужно решить самому. Не то, что написано в инструкции, а то, что происходит в обычный вторник. Когда всё на одной странице, видно, что можно отдать программе или ИИ, а что должно остаться у человека.',
  exampleLabel: 'Пример: небольшая мастерская',
  decideLabel: 'Решает человек',
  example: [
    { text: 'Клиент звонит' },
    { text: 'Записываем, что сломалось' },
    { text: 'Называем цену', decide: true },
    { text: 'Заказываем деталь' },
    { text: 'Делаем ремонт' },
    { text: 'Перезваниваем клиенту' }
  ],
  cta: { label: 'Попросить карту для моего бизнеса', href: '#contact' }
};

export const RU_HOW = {
  heading: 'Как это проходит',
  steps: [
    {
      title: 'Вы пишете мне',
      body: 'Коротко: что у вас забирает время и кто это держит в голове.'
    },
    {
      title: 'Рисуем карту',
      body: 'Я смотрю, как работа идёт на самом деле, и собираю её на одной странице.'
    },
    {
      title: 'Выбираем, что убрать первым',
      body: 'Вместе берём один процесс и делаю его по шагам. Один проект за раз.'
    }
  ]
};

export const RU_APP = {
  heading: 'Моё приложение: Routine Run',
  icon: '/routine-run-icon.webp',
  body: [
    'Routine Run это приложение для iPhone и Apple Watch. Я сделал его сам. Вы описываете рутину одним предложением, а приложение ведёт по ней шаг за шагом.',
    'С каждым разом рутину можно поправить, и она становится лучше. В App Store с 25 октября 2026.'
  ],
  links: [
    { label: 'Скачать в App Store', href: SITE.links.appStore },
    { label: 'routinerun.com', href: SITE.links.routineRun }
  ],
  clip: {
    kind: 'Ищу партнёров',
    title: 'Пилот для местного бизнеса',
    body:
      'Код или метка у двери открывает шаги на телефоне посетителя. Ничего устанавливать не нужно. Ищу места, где люди сами проходят порядок действий: аренда, кемпинги, клиники, приюты. Начинаю в Палм-Косте.',
    link: { label: 'Стать пилотом', href: '#contact' }
  }
};

export const RU_ABOUT = {
  heading: 'Коротко обо мне',
  paragraphs: [
    'Я живу в Палм-Косте, во Флориде. Говорю по-русски.',
    'Много лет делал программы для больших компаний: BigPanda, Autodesk, Groupon. Поэтому знаю, как выглядит система, которая работает под нагрузкой.',
    'Потом был техническим директором в Structed AI, с декабря 2025 по октябрь 2026. Это был ИИ, который сам проводил интервью с клиентом и собирал из него описание задачи. Сейчас им занимается основательница, а я делаю Routine Run.'
  ],
  links: [
    { label: 'LinkedIn', href: SITE.links.linkedin },
    { label: 'GitHub', href: SITE.links.github }
  ]
};

export const RU_CONTACT = {
  heading:
    'Если что-то в вашем бизнесе работает только потому, что один человек всё помнит, давайте начнём с этого.',
  sub: 'Напишите, что это и кто это держит. Читаю всё сам. Можно по-русски.',
  reasons: [
    'Карта процессов',
    'Проект по процессам',
    'Пилот App Clip',
    'Routine Run: вопрос или ошибка',
    'Просто привет'
  ],
  fillAll: 'Заполните все поля перед отправкой.',
  sent: 'Получил. Отвечу в ближайшее время.',
  failed: 'Не удалось отправить. Попробуйте ещё раз чуть позже.',
  wrong: 'Что-то пошло не так. Попробуйте ещё раз.',
  name: 'Имя',
  namePh: 'Как к вам обращаться',
  email: 'Почта',
  emailPh: 'you@company.com',
  topic: 'О чём речь',
  message: 'Сообщение',
  messagePh: 'Что это за процесс и кто его держит сейчас?',
  sending: 'Отправляю',
  send: 'Отправить',
  orEmail: 'Или напишите на'
};
