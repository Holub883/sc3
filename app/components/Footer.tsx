import Link from 'next/link';

export default function Footer() {
    return (
        <footer id="contact" className="bg-stone-50 text-stone-600 py-24 border-t border-stone-200">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-serif text-stone-900 mb-12 italic">Майстерня пам'яті</h2>

                <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16 text-sm font-medium uppercase tracking-widest">
                    <Link href="#catalog" className="hover:text-stone-900 transition">Каталог</Link>
                    <Link href="#about" className="hover:text-stone-900 transition">Про нас</Link>
                    <Link href="tel:+380951737912" className="hover:text-stone-900 transition text-stone-900">+38 (095) 173-79-12</Link>
                    <Link href="#" className="hover:text-stone-900 transition">Доставка</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-y border-stone-200 py-10">
                    <p className="text-xs uppercase tracking-tighter">📍 Житомирська обл.</p>
                    <div className="flex justify-center gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all">Vb</a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all">Tg</a>
                    </div>
                    <p className="text-xs uppercase tracking-tighter">🕒 Пн-Сб: 09:00 — 18:00</p>
                </div>

                <p className="mt-12 text-[10px] uppercase tracking-widest opacity-40">
                    © {new Date().getFullYear()} Гранітна майстерня. Всі права захищені.
                </p>
            </div>
        </footer>
    );
}