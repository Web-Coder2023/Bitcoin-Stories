import { ReactNode } from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div 
      className={`animate-pulse rounded-lg bg-gray-200 ${className}`}
      aria-label="Загрузка..."
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all">
      <Skeleton className="mb-3 h-7 w-3/4" />
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="mb-12 text-center">
      <Skeleton className="mx-auto mb-4 h-12 w-64" />
      <Skeleton className="mx-auto mb-2 h-4 w-96 max-w-full" />
      <Skeleton className="mx-auto h-4 w-80 max-w-full" />
    </div>
  );
}

export function SkeletonPrice() {
  return (
    <div className="rounded-xl border border-orange-300 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 shadow-md">
      <Skeleton className="mb-4 h-7 w-56" />
      <Skeleton className="mb-3 h-12 w-48" />
      <Skeleton className="h-8 w-36" />
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i} 
          className={`h-4 ${i === lines - 1 ? 'w-4/5' : 'w-full'}`} 
        />
      ))}
    </div>
  );
}
