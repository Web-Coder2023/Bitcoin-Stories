'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

const faqs = [
  {
    question: 'Можно ли потерять Bitcoin?',
    answer: 'Да, если вы потеряете доступ к своему кошельку (приватному ключу), Bitcoin будут утеряны навсегда. Поэтому важно хранить резервные копии.',
  },
  {
    question: 'Является ли Bitcoin анонимным?',
    answer: 'Bitcoin псевдонимен, а не анонимен. Все транзакции публичны в блокчейне, но адреса не связаны напрямую с личностью.',
  },
  {
    question: 'Сколько времени занимает транзакция?',
    answer: 'Обычно транзакция подтверждается в течение 10-60 минут, в зависимости от комиссии и загруженности сети.',
  },
  {
    question: 'Можно ли отменить транзакцию Bitcoin?',
    answer: 'Нет, после подтверждения транзакции в блокчейне её невозможно отменить или изменить.',
  },
];

function AccordionItem({ 
  question, 
  answer, 
  isOpen, 
  onToggle 
}: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-inset"
        aria-expanded={isOpen}
      >
        <span className="pr-4 font-medium text-gray-800">{question}</span>
        <span 
          className={`flex-shrink-0 text-2xl font-light text-orange-600 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <div
        style={{ height: `${height}px` }}
        className="overflow-hidden transition-all duration-300 ease-in-out"
      >
        <div ref={contentRef} className="border-t border-gray-200 p-5 text-gray-700">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function BitcoinContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Заголовок */}
      <div className="mb-12">
        <div className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
          📚 Подробная статья
        </div>
        <h1 className="mb-4 text-4xl font-bold text-gray-800 sm:text-5xl">
          Что такое Bitcoin
        </h1>
        <p className="text-lg text-gray-600">
          Полное руководство по первой криптовалюте в мире
        </p>
      </div>

      {/* Секция: История */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">📜</span>
          История Bitcoin
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Bitcoin был создан в 2008 году неизвестным человеком или группой людей под псевдонимом 
            Сатоши Накамото. 31 октября 2008 года была опубликована белая книга (whitepaper) под 
            названием "Bitcoin: A Peer-to-Peer Electronic Cash System".
          </p>
          <p>
            3 января 2009 года был добыт первый блок Bitcoin, известный как "genesis block" или 
            "блок 0". В нём Сатоши оставил сообщение: "The Times 03/Jan/2009 Chancellor on brink 
            of second bailout for banks" — заголовок из газеты The Times о финансовом кризисе.
          </p>
          <p>
            Первая транзакция Bitcoin произошла 12 января 2009 года, когда Сатоши отправил 10 BTC 
            программисту Хэлу Финни. С тех пор Bitcoin прошёл путь от эксперимента до глобальной 
            финансовой системы с капитализацией в сотни миллиардов долларов.
          </p>
        </div>
      </section>

      {/* Секция: Как работает */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">⚙️</span>
          Как работает Bitcoin
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Bitcoin основан на технологии блокчейн — цепочке блоков, содержащих информацию 
            о транзакциях. Каждый блок связан с предыдущим криптографически, что делает 
            систему защищённой от подделок.
          </p>
          <p>
            Майнеры используют вычислительную мощность для решения сложных математических 
            задач, подтверждая транзакции и добавляя новые блоки в цепь. За это они 
            получают вознаграждение в виде новых Bitcoin.
          </p>
          <p>
            Сеть Bitcoin полностью децентрализована — нет единого сервера или организации, 
            контролирующей систему. Это делает её устойчивой к цензуре и отказам.
          </p>
        </div>
      </section>

      {/* Секция: Халвинг */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-orange-50 to-red-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">✂️</span>
          Халвинг
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Халвинг (от англ. halving — "половинение") — это событие, при котором вознаграждение 
            майнерам за добычу нового блока уменьшается вдвое. Это происходит каждые 210 000 блоков, 
            примерно раз в четыре года.
          </p>
          <p>
            Первый халвинг произошёл в 2012 году (50 → 25 BTC), второй — в 2016 году (25 → 12.5 BTC), 
            третий — в 2020 году (12.5 → 6.25 BTC), четвёртый — в 2024 году (6.25 → 3.125 BTC). 
            Следующий халвинг ожидается в 2028 году, когда награда составит 1.5625 BTC.
          </p>
          <p>
            Халвинг является ключевым механизмом контроля инфляции Bitcoin. Он обеспечивает 
            постепенное замедление эмиссии новых монет и приближает момент, когда будет достигнут 
            лимит в 21 миллион BTC (примерно в 2140 году).
          </p>
        </div>
      </section>

      {/* Секция: Безопасность */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">🔒</span>
          Безопасность
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Безопасность Bitcoin обеспечивается криптографией и распределённой природой сети. 
            Каждая транзакция подписывается приватным ключом отправителя и может быть проверена 
            публичным ключом, что делает подделку практически невозможной.
          </p>
          <p>
            Сеть защищена алгоритмом Proof-of-Work (доказательство работы), который требует 
            огромных вычислительных мощностей для атаки. Чтобы изменить историю транзакций, 
            злоумышленнику потребовалось бы контролировать более 51% вычислительной мощности сети.
          </p>
          <p>
            Важно понимать, что безопасность ваших Bitcoin зависит от сохранности приватных ключей. 
            Используйте надёжные кошельки, двухфакторную аутентификацию и никогда не делитесь 
            своими ключами с третьими лицами.
          </p>
        </div>
      </section>

      {/* Секция: Децентрализация */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">🌐</span>
          Децентрализация
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Децентрализация — это ключевая особенность Bitcoin, отличающая его от традиционных 
            финансовых систем. В сети Bitcoin нет центрального органа управления, банка или 
            сервера, который можно было бы отключить или подвергнуть цензуре.
          </p>
          <p>
            Сеть состоит из тысяч независимых узлов (нод), распределённых по всему миру. Каждый 
            узел хранит полную копию блокчейна и проверяет все транзакции. Это означает, что даже 
            если часть узлов выйдет из строя, сеть продолжит работать.
          </p>
          <p>
            Децентрализация обеспечивает устойчивость к цензуре, отказоустойчивость и независимость 
            от политических решений. Никто не может заблокировать ваш счёт, конфисковать средства 
            или запретить транзакции без вашего согласия.
          </p>
        </div>
      </section>

      {/* Секция: Почему ограничен 21 млн */}
      <section className="mb-10 rounded-xl border border-gray-200 bg-gradient-to-br from-yellow-50 to-amber-50 p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-gray-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm text-xl">💎</span>
          Почему ограничен 21 миллионом
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-gray-700">
          <p>
            Максимальное количество Bitcoin ограничено 21 миллионом монет. Это жёсткое 
            ограничение заложено в протоколе и не может быть изменено без согласия 
            большинства участников сети.
          </p>
          <p>
            Ограниченное предложение делает Bitcoin дефляционным активом, в отличие от 
            фиатных валют, которые могут печататься центральными банками без ограничений. 
            Это одна из причин, по которой Bitcoin называют "цифровым золотом".
          </p>
          <p>
            Каждые 210 000 блоков (примерно раз в 4 года) происходит халвинг — 
            вознаграждение майнерам за блок уменьшается вдвое. На 2025 год текущая награда 
            составляет 3.125 BTC за блок. Последний Bitcoin будет добыт примерно в 2140 году.
          </p>
        </div>
      </section>

      {/* FAQ блок */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">
          Часто задаваемые вопросы
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFaq === index}
              onToggle={() => setOpenFaq(openFaq === index ? null : index)}
            />
          ))}
        </div>
      </section>

      {/* Кнопка назад */}
      <section className="text-center">
        <Link
          href="/"
          className="group inline-flex items-center justify-center gap-2 rounded-lg border-2 border-orange-500 bg-white px-8 py-4 text-base font-semibold text-orange-500 shadow-sm transition-all duration-300 hover:bg-orange-50 hover:shadow-md hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
          Назад на главную
        </Link>
      </section>
    </div>
  );
}
