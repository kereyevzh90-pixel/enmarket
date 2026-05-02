import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface DBProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  image_url: string;
  profiles: { store_name: string };
}

export default function Home() {
  const [products, setProducts] = useState<DBProduct[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    supabase
      .from('products')
      .select('id, name, price, category, image_url, profiles(store_name)')
      .order('created_at', { ascending: false })
      .limit(4)
      .then(({ data }) => setProducts((data as unknown as DBProduct[]) || []));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Всё что нужно —<br />в одном месте
          </h1>
          <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
            Покупайте у реальных продавцов. Оплата по телефону — просто и удобно.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/catalog" className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
              Перейти в каталог
            </Link>
            <Link to="/auth" className="border border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Стать продавцом
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '📞', label: 'Оплата по звонку', sub: 'Договоритесь с продавцом' },
            { icon: '🏪', label: 'Реальные продавцы', sub: 'Живые люди, не боты' },
            { icon: '🔒', label: 'Бесплатно', sub: 'Размещение товаров' },
            { icon: '💬', label: 'Просто', sub: 'Зарегистрируйся за минуту' },
          ].map(f => (
            <div key={f.label}>
              <div className="text-3xl mb-1">{f.icon}</div>
              <div className="font-semibold text-gray-800 text-sm">{f.label}</div>
              <div className="text-gray-400 text-xs">{f.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Свежие товары</h2>
          <Link to="/catalog" className="text-indigo-600 hover:underline text-sm font-medium">Смотреть все →</Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl">
            <div className="text-4xl mb-3">🛍️</div>
            <p className="text-gray-500 mb-4">Пока нет товаров</p>
            <Link to="/auth" className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700">
              Добавить первый товар
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                <Link to={`/product/${p.id}`}>
                  <div className="h-48 bg-gray-100 overflow-hidden">
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl">📦</div>
                    )}
                  </div>
                </Link>
                <div className="p-4">
                  <span className="text-xs text-indigo-500 font-medium">{p.category}</span>
                  <Link to={`/product/${p.id}`}>
                    <h3 className="mt-1 text-gray-900 font-semibold text-sm hover:text-indigo-600">{p.name}</h3>
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">{p.profiles?.store_name}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold">{Number(p.price).toLocaleString('ru-RU')} ₽</span>
                    <button
                      onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image_url || '', category: p.category, description: '', rating: 5, reviews: 0 })}
                      className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-indigo-700"
                    >
                      В корзину
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Хотите продавать?</h2>
          <p className="text-gray-500 mb-6">Зарегистрируйтесь и добавляйте свои товары бесплатно. Покупатели увидят ваш номер телефона.</p>
          <Link to="/auth" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-block">
            Начать продавать
          </Link>
        </div>
      </section>
    </div>
  );
}
