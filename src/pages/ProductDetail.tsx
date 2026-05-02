import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Товар не найден</h2>
        <Link to="/catalog" className="text-indigo-600 hover:underline">Вернуться в каталог</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link to="/catalog" className="text-indigo-600 hover:underline text-sm mb-6 inline-block">
        ← Назад в каталог
      </Link>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden md:flex">
        <div className="md:w-1/2 bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <span className="text-xs text-indigo-500 font-medium uppercase tracking-wide mb-2">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400">{'★'.repeat(Math.round(product.rating))}</span>
            <span className="text-gray-500 text-sm">{product.rating} · {product.reviews} отзывов</span>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="text-4xl font-bold text-gray-900 mb-6">
            {product.price.toLocaleString('ru-RU')} ₽
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-xl font-semibold text-lg transition-all ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-98'
            }`}
          >
            {added ? '✓ Добавлено в корзину' : 'В корзину'}
          </button>
        </div>
      </div>
    </div>
  );
}
