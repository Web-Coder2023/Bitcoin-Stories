import { BitcoinData } from './types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true';

export async function getBtcPrice(): Promise<BitcoinData | null> {
  try {
    const response = await fetch(COINGECKO_API, {
      next: { revalidate: 60 }, // Кэшировать на 60 секунд
    });

    if (!response.ok) {
      throw new Error('Не удалось загрузить данные');
    }

    const data = await response.json();
    return data as BitcoinData;
  } catch (error) {
    console.error('Ошибка при загрузке цены Bitcoin:', error);
    return null;
  }
}
