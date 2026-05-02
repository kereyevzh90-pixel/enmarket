import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden h-52 bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-4">
        <span className="text-xs text-indigo-500 font-medium uppercase tracking-wide">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1 text-gray-900 font-semibold text-sm leading-snug hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-xs">{'★'.repeat(Math.round(product.rating))}</span>
          <span className="text-gray-400 text-xs">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-gray-900">
            {product.price.toLocaleString('ru-RU')} ₽
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-indigo-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all"
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
