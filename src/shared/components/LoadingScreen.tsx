import { cn } from '@/shared/lib/cn'

interface LoadingScreenProps {
  message?: string
  className?: string
}

export function LoadingScreen({ message, className }: LoadingScreenProps) {
  return (
    <div
      className={cn(
        'flex min-h-screen flex-col items-center justify-center gap-3 bg-background',
        className,
      )}
    >
      <div className="border-primary h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
      {message && <p className="text-muted-foreground text-sm">{message}</p>}
    </div>
  )
}
