import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Всё что нужно —<br />в одном месте
          </h1>
          <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
            Лучшие товары по лучшим ценам. Быстрая доставка по всей России.
          </p>
          <Link
            to="/catalog"
            className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors inline-block"
          >
            Перейти в каталог
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '🚚', label: 'Бесплатная доставка', sub: 'от 3 000 ₽' },
            { icon: '🔄', label: 'Возврат 30 дней', sub: 'без вопросов' },
            { icon: '🔒', label: 'Безопасная оплата', sub: 'защищённые платежи' },
            { icon: '💬', label: 'Поддержка 24/7', sub: 'всегда на связи' },
          ].map(f => (
            <div key={f.label}>
              <div className="text-3xl mb-1">{f.icon}</div>
              <div className="font-semibold text-gray-800 text-sm">{f.label}</div>
              <div className="text-gray-400 text-xs">{f.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Популярные товары</h2>
          <Link to="/catalog" className="text-indigo-600 hover:underline text-sm font-medium">
            Смотреть все →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
