"use client";
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[100] bg-white/70 backdrop-blur-md border border-stone-200 shadow-sm rounded-full">
            <div className="px-8 h-14 flex items-center justify-between">
                <Link href="/" className="font-serif text-lg text-stone-900 tracking-tight">
                    Майстерня<span className="text-stone-400 italic">Граніту</span>
                </Link>

                <div className="hidden md:flex gap-8">
                    {['Каталог', 'Послуги', 'Про нас'].map((item) => (
                        <Link
                            key={item}
                            href={`#${item === 'Каталог' ? 'catalog' : ''}`}
                            className="text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                <a
                    href="tel:+380951737912"
                    className="text-xs font-bold bg-stone-900 text-white px-6 py-2 rounded-full hover:bg-stone-700 transition shadow-md"
                >
                    Консультація
                </a>
            </div>
        </nav>
    );
}