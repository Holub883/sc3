import { Metadata } from 'next';
import ServiceCard from './components/ServiceCard';
import About from "./components/AboutUs";
import QuickContact from "@/app/components/QuickContact";
import Catalog from "@/app/components/Catalog";

export const metadata: Metadata = {
    title: "Меморіальна Архітектура | Головна",
    description: "Створюємо символи пам'яті, що живуть крізь покоління.",
};

export default function Home() {
    return (
        <main className="min-h-screen bg-white text-stone-800">
            <QuickContact />

            {/* --- Hero Section: Light & Airy --- */}
            <section className="relative min-h-[85vh] flex flex-col justify-center px-6">
                {/* Декоративний фон - м'яка пляма або дуже світла текстура каменю */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#f5f5f4_0%,_transparent_40%)]" />

                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                    <div className="lg:col-span-7">
                        <h1 className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 text-stone-900">
                            Мистецтво зберігати <br />
                            <span className="font-serif italic text-stone-500">найцінніше</span>
                        </h1>
                        <p className="text-xl text-stone-500 max-w-lg mb-10 leading-relaxed">
                            Власне виробництво повного циклу: від видобутку каменю до художнього гравіювання.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="#catalog" className="bg-stone-900 text-white px-10 py-4 rounded-full hover:bg-stone-700 transition-all">
                                Дивитись каталог
                            </a>
                            <button className="flex items-center gap-3 px-6 py-4 font-medium hover:text-stone-500 transition-colors">
                                <span className="w-10 h-px bg-stone-300" />
                                Наші контакти
                            </button>
                        </div>
                    </div>

                    {/* Геометричний акцент замість простого фото */}
                    <div className="lg:col-span-5 relative hidden lg:block">
                        <div className="aspect-[4/5] bg-stone-100 rounded-t-full overflow-hidden border border-stone-200 shadow-sm">
                            {/* Тут може бути ваше головне фото */}
                            <div className="w-full h-full bg-[url('/stone-texture-light.jpg')] bg-cover opacity-80" />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white p-8 shadow-xl max-w-[200px]">
                            <p className="text-3xl font-serif">15+</p>
                            <p className="text-xs uppercase tracking-tighter text-stone-400">Років досвіду в обробці каменю</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Stats / Trust Bar --- */}
            <div className="border-y border-stone-100 py-10 bg-stone-50/50">
                <div className="container mx-auto px-6 flex flex-wrap justify-between gap-8">
                    {['Граніт та Базальт', 'Гарантія 10 років', 'Монтаж по всій області', '3D Моделювання'].map((item) => (
                        <div key={item} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                            <span className="text-sm font-medium uppercase tracking-widest text-stone-600">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- About Section --- */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <About />
                </div>
            </section>

            {/* --- Catalog Section: Floating Cards --- */}
            <section id="catalog" className="py-24 bg-stone-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-serif mb-4">Наші вироби</h2>
                        <div className="w-20 h-1 bg-stone-900 mx-auto" />
                    </div>

                    {/* Catalog component rendering */}
                    <Catalog />

                    <div className="mt-16 text-center">
                        <p className="text-stone-400 italic mb-6">Не знайшли те, що шукали? Ми розробимо індивідуальний проект.</p>
                        <button className="border-b-2 border-stone-900 pb-1 font-semibold hover:text-stone-500 transition-colors">
                            Замовити розрахунок ціни
                        </button>
                    </div>
                </div>
            </section>

            {/* --- Minimal Footer --- */}
            <footer className="py-20 bg-white">
                <div className="container mx-auto px-6 text-center">
                    <h3 className="text-2xl font-serif mb-8 italic">Майстерня пам'яті</h3>
                    <nav className="flex justify-center gap-8 text-sm uppercase tracking-widest text-stone-400 mb-12">
                        <a href="#" className="hover:text-stone-900">Головна</a>
                        <a href="#catalog" className="hover:text-stone-900">Каталог</a>
                        <a href="#about" className="hover:text-stone-900">Про нас</a>
                    </nav>
                    <p className="text-stone-300 text-sm">© 2024 Всі права захищені.</p>
                </div>
            </footer>
        </main>
    );
}