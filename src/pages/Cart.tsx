import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Корзина пуста</h2>
        <p className="text-gray-500 mb-6">Добавьте товары из каталога</p>
        <Link
          to="/catalog"
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-block"
        >
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Корзина</h1>

      <div className="md:flex gap-8">
        {/* Items */}
        <div className="flex-1 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-cover rounded-xl bg-gray-100"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                <p className="text-indigo-600 font-bold mt-1">
                  {product.price.toLocaleString('ru-RU')} ₽
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-indigo-400 font-bold text-lg text-gray-600"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-indigo-400 font-bold text-lg text-gray-600"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-bold text-gray-900 text-sm">
                  {(product.price * quantity).toLocaleString('ru-RU')} ₽
                </p>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-red-400 hover:text-red-600 text-xs mt-1 transition-colors"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-gray-400 hover:text-red-500 text-sm transition-colors mt-2"
          >
            Очистить корзину
          </button>
        </div>

        {/* Summary */}
        <div className="md:w-80 mt-6 md:mt-0">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Итого</h2>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Товары ({items.reduce((s, i) => s + i.quantity, 0)} шт.)</span>
                <span>{totalPrice.toLocaleString('ru-RU')} ₽</span>
              </div>
              <div className="flex justify-between">
                <span>Доставка</span>
                <span className="text-green-600">{totalPrice >= 3000 ? 'Бесплатно' : '299 ₽'}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-lg text-gray-900 mb-6">
              <span>К оплате</span>
              <span>
                {(totalPrice < 3000 ? totalPrice + 299 : totalPrice).toLocaleString('ru-RU')} ₽
              </span>
            </div>

            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
              Оформить заказ
            </button>

            <Link
              to="/catalog"
              className="block text-center text-indigo-600 hover:underline text-sm mt-3"
            >
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
