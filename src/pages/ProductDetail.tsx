import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface DBProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image_url: string;
  profiles: { store_name: string; phone: string };
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<DBProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('products')
        .select('*, profiles(store_name, phone)')
        .eq('id', id)
        .single();
      setProduct(data);
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) return <div className="flex items-center justify-center py-20 text-gray-400">Загрузка...</div>;

  if (!product) return (
    <div className="max-w-6xl mx-auto px-4 py-16 text-center">
      <div className="text-5xl mb-4">😕</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Товар не найден</h2>
      <Link to="/catalog" className="text-indigo-600 hover:underline">Вернуться в каталог</Link>
    </div>
  );

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image_url || '', category: product.category, description: product.description || '', rating: 5, reviews: 0 });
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
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-96 object-cover" />
          ) : (
            <div className="w-full h-96 flex items-center justify-center text-8xl">📦</div>
          )}
        </div>

        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <span className="text-xs text-indigo-500 font-medium uppercase tracking-wide mb-2">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          {product.description && (
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          )}

          <div className="text-4xl font-bold text-gray-900 mb-6">
            {Number(product.price).toLocaleString('ru-RU')} ₽
          </div>

          {/* Seller contact */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Продавец: <span className="font-semibold">{product.profiles?.store_name}</span></p>
            <p className="text-sm text-gray-600">Для оплаты позвоните:</p>
            <a
              href={`tel:${product.profiles?.phone}`}
              className="text-xl font-bold text-green-600 hover:text-green-700 flex items-center gap-2 mt-1"
            >
              📞 {product.profiles?.phone}
            </a>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-xl font-semibold text-lg transition-all ${
              added ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {added ? '✓ Добавлено в корзину' : 'В корзину'}
          </button>
        </div>
      </div>
    </div>
  );
}
