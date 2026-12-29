import { cn } from '@/lib/utils';

export default function SelectNativo({ className, ...props }: React.ComponentProps<'select'>) {
    return (
        <select
            className={cn(
                'h-9 min-w-0 rounded-md border border-input bg-card px-2 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50',
                className
            )}
            {...props}
        />
    );
}
