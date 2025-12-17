import BitcoinContent from './BitcoinContent';

// Искусственная задержка для демонстрации skeleton
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export default async function BitcoinPage() {
  // Добавляем задержку для демонстрации skeleton
  await delay(800);
  
  return <BitcoinContent />;
}
