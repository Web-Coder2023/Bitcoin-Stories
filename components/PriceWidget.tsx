import { getBtcPrice } from '@/lib/getBtcPrice';

export default async function PriceWidget() {
  const data = await getBtcPrice();

  if (!data) {
    return (
      <div className="rounded-xl border border-orange-300 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 shadow-md">
        <h3 className="mb-2 text-xl font-semibold text-gray-800">
          💰 Текущая цена Bitcoin
        </h3>
        <p className="text-sm text-gray-600">
          Данные временно недоступны
        </p>
      </div>
    );
  }

  const price = data.bitcoin.usd;
  const change = data.bitcoin.usd_24h_change;
  const isPositive = change >= 0;

  return (
    <div className="rounded-xl border border-orange-300 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 shadow-md transition-all duration-300 hover:shadow-lg">
      <h3 className="mb-4 text-xl font-semibold text-gray-800">
        💰 Текущая цена Bitcoin
      </h3>
      
      <div className="mb-3">
        <span className="text-4xl font-bold text-orange-600">
          ${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}
        </span>
        <span className="ml-2 text-base font-medium text-gray-600">USD</span>
      </div>
      
      <div className="flex items-center gap-2">
        <span 
          className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${
            isPositive 
              ? 'bg-emerald-100 text-emerald-700' 
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
        </span>
        <span className="text-sm text-gray-600">за 24 часа</span>
      </div>
    </div>
  );
}
