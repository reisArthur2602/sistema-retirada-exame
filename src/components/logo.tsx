import Link from 'next/link';

import { cn } from '@/lib/utils';

type LogoProps = {
    href?: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'light';
};

const config = {
    sm: { box: 'size-8', icon: 'size-[18px]', text: 'text-lg', gap: 'gap-2' },
    md: { box: 'size-9', icon: 'size-5', text: 'text-xl', gap: 'gap-2.5' },
    lg: { box: 'size-11', icon: 'size-6', text: 'text-2xl', gap: 'gap-3' },
};

/* Marca: pulso de ECG dentro de um cartão, com um ponto de "resultado pronto". */
const PulseMark = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
    >
        <path d="M2.5 13h3.4l1.7-3.2 2.5 6.4 2-9 1.8 5.8h2.6" />
        <circle cx="20" cy="13" r="1.5" fill="currentColor" stroke="none" />
    </svg>
);

export const Logo = ({ href = '/', className, size = 'md', variant = 'default' }: LogoProps) => {
    const c = config[size];
    const isLight = variant === 'light';

    return (
        <Link href={href} className={cn('inline-flex items-center group', c.gap, className)}>
            <div className="relative">
                {/* Brilho ambiente suave */}
                <div className="absolute -inset-1 rounded-2xl bg-blue-500/30 blur-md opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Cartão com gradiente */}
                <div
                    className={cn(
                        'relative flex items-center justify-center rounded-[0.7rem]',
                        'bg-linear-to-br from-sky-400 via-blue-500 to-indigo-700',
                        'shadow-lg shadow-blue-500/30 ring-1 ring-white/15',
                        'transition-transform duration-200 ease-out group-hover:scale-105',
                        c.box
                    )}
                >
                    {/* Realce superior interno */}
                    <div className="absolute inset-0 rounded-[0.7rem] bg-linear-to-tr from-white/0 via-white/0 to-white/35" />

                    <PulseMark className={cn('relative z-10 text-white', c.icon)} />
                </div>
            </div>

            <span className={cn('font-bold tracking-tight leading-none', c.text)}>
                {isLight ? (
                    <span className="text-white/85">
                        Meu<span className="text-white font-extrabold">Exame</span>
                    </span>
                ) : (
                    <span className="text-foreground">
                        Meu<span className="text-blue-500">Exame</span>
                    </span>
                )}
            </span>
        </Link>
    );
};
