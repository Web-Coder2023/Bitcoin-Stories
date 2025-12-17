import { SkeletonCard, SkeletonPrice, Skeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero skeleton */}
      <section className="mb-16 text-center">
        <Skeleton className="mx-auto mb-6 h-8 w-48" />
        <Skeleton className="mx-auto mb-6 h-14 w-64" />
        <Skeleton className="mx-auto mb-2 h-6 w-96 max-w-full" />
        <Skeleton className="mx-auto h-6 w-80 max-w-full" />
      </section>

      {/* Карточки skeleton */}
      <section className="mb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>

      {/* Цена skeleton */}
      <section className="mb-12">
        <SkeletonPrice />
      </section>

      {/* Кнопка skeleton */}
      <section className="flex justify-center">
        <Skeleton className="h-14 w-56 rounded-lg" />
      </section>
    </div>
  );
}
