import Link from 'next/link';
import { Suspense } from 'react';
import PriceWidget from '@/components/PriceWidget';
import { SkeletonPrice } from '@/components/Skeleton';

// Искусственная задержка для демонстрации skeleton
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const topics = [
  {
    title: 'История Bitcoin',
    description: 'Узнайте, как появился Bitcoin и кто его создал. История развития первой криптовалюты.',
    icon: '📜',
    gradient: 'from-blue-50 to-cyan-50',
  },
  {
    title: 'Как работает Bitcoin',
    description: 'Технология блокчейн, майнинг и принципы работы децентрализованной сети.',
    icon: '⚙️',
    gradient: 'from-purple-50 to-pink-50',
  },
  {
    title: 'Халвинг',
    description: 'Что такое халвинг Bitcoin и как он влияет на эмиссию и цену криптовалюты.',
    icon: '✂️',
    gradient: 'from-orange-50 to-red-50',
  },
  {
    title: 'Безопасность',
    description: 'Как обеспечивается безопасность сети Bitcoin и защита транзакций.',
    icon: '🔒',
    gradient: 'from-green-50 to-emerald-50',
  },
  {
    title: 'Децентрализация',
    description: 'Почему децентрализация важна и как она реализована в Bitcoin.',
    icon: '🌐',
    gradient: 'from-indigo-50 to-blue-50',
  },
  {
    title: 'Ограничение 21 млн',
    description: 'Почему максимальное количество Bitcoin ограничено 21 миллионом монет.',
    icon: '💎',
    gradient: 'from-yellow-50 to-amber-50',
  },
];

export default async function Home() {
  // Добавляем задержку для демонстрации skeleton
  await delay(800);
  
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero блок */}
      <section className="mb-16 text-center">
        <div className="mb-6 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
          ₿ Образовательный проект
        </div>
        <h1 className="mb-6 bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl lg:text-6xl">
          Bitcoin
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">
          Первая децентрализованная цифровая валюта. Узнайте всё о технологии, 
          которая изменила мир финансов.
        </p>
      </section>

      {/* Карточки тем */}
      <section className="mb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br ${topic.gradient} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-orange-300`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-sm text-3xl">
                {topic.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800 transition-colors group-hover:text-orange-600">
                {topic.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Блок цены Bitcoin */}
      <section className="mb-12">
        <Suspense fallback={<SkeletonPrice />}>
          <PriceWidget />
        </Suspense>
      </section>

      {/* Кнопка */}
      <section className="text-center">
        <Link
          href="/bitcoin"
          className="group inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-8 py-4 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
        >
          Читать подробнее
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </section>
    </div>
  );
}
