import { Skeleton, SkeletonText } from '@/components/Skeleton';

export default function Loading() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Заголовок skeleton */}
      <div className="mb-12">
        <Skeleton className="mb-4 h-8 w-48" />
        <Skeleton className="mb-4 h-12 w-96 max-w-full" />
        <Skeleton className="h-6 w-80 max-w-full" />
      </div>

      {/* Секции skeleton */}
      {Array.from({ length: 4 }).map((_, i) => (
        <section key={i} className="mb-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <Skeleton className="mb-4 h-8 w-64" />
          <div className="space-y-4">
            <SkeletonText lines={3} />
          </div>
        </section>
      ))}

      {/* FAQ skeleton */}
      <section className="mb-12">
        <Skeleton className="mb-6 h-8 w-80" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
            >
              <Skeleton className="h-6 w-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Кнопка skeleton */}
      <section className="flex justify-center">
        <Skeleton className="h-14 w-56 rounded-lg" />
      </section>
    </div>
  );
}
