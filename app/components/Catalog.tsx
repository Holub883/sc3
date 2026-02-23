"use client";
import { useState } from 'react';
interface Monument {
    id: number;
    title: string;
    category: 'single' | 'double' | 'complex';
    price: string;
    image: string;
}

// 2. Оголошуємо дані (важливо, щоб ця змінна була ТУТ або імпортована)
const monuments: Monument[] = [
    { id: 1, title: 'Одинарний класичний', category: 'single', price: 'від 12 000 грн', image: '/mon1.jpg' },
    { id: 2, title: 'Меморіальний комплекс', category: 'complex', price: 'від 45 000 грн', image: '/mon2.jpg' },
    { id: 3, title: 'Подвійний пам’ятник', category: 'double', price: 'від 25 000 грн', image: '/mon3.jpg' },
    { id: 4, title: 'Ексклюзивна стела', category: 'single', price: 'від 18 000 грн', image: '/mon4.jpg' },
];

export default function Catalog() {
    const [filter, setFilter] = useState<'all' | 'single' | 'double' | 'complex'>('all');

    const filteredMonuments = filter === 'all'
        ? monuments
        : monuments.filter(m => m.category === filter);
    return (
        <section id="catalog" className="py-24 bg-stone-50 text-stone-800">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif mb-4">Каталог виробів</h2>
                    <div className="w-16 h-1 bg-stone-900 mx-auto mb-8" />

                    <div className="inline-flex p-1 bg-stone-200/50 rounded-full">
                        {['all', 'single', 'double', 'complex'].map((id) => (
                            <button
                                key={id}
                                onClick={() => setFilter(id as any)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                                    filter === id ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'
                                }`}
                            >
                                {id === 'all' ? 'Всі' : id === 'single' ? 'Одинарні' : id === 'double' ? 'Подвійні' : 'Комплекси'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredMonuments.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all border border-stone-100 group">
                            <div className="rounded-xl overflow-hidden aspect-square mb-6">
                                <img src={item.image} alt={item.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="px-2 pb-2">
                                <h3 className="text-lg font-semibold text-stone-900 mb-1">{item.title}</h3>
                                <p className="text-stone-400 text-sm font-medium uppercase tracking-tighter">{item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}