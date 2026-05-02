import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

interface SellerProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image_url: string;
}

const CATEGORIES = ['Электроника', 'Одежда', 'Обувь', 'Аксессуары', 'Дом и сад', 'Спорт', 'Другое'];

const emptyForm = { name: '', price: '', category: 'Другое', description: '', image_url: '' };

export default function Dashboard() {
  const { user, profile, loading, signOut, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [editProfile, setEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ store_name: '', phone: '' });

  useEffect(() => {
    if (!loading && !user) navigate('/auth');
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  useEffect(() => {
    if (profile) setProfileForm({ store_name: profile.store_name, phone: profile.phone });
  }, [profile]);

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('seller_id', user!.id)
      .order('created_at', { ascending: false });
    setProducts(data || []);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      image_url: form.image_url,
      seller_id: user!.id,
    };

    let err;
    if (editId) {
      ({ error: err } = await supabase.from('products').update(payload).eq('id', editId));
    } else {
      ({ error: err } = await supabase.from('products').insert(payload));
    }

    if (err) { setError(err.message); setSaving(false); return; }

    await fetchProducts();
    setShowForm(false);
    setEditId(null);
    setForm(emptyForm);
    setSaving(false);
  };

  const handleEdit = (p: SellerProduct) => {
    setForm({ name: p.name, price: String(p.price), category: p.category, description: p.description || '', image_url: p.image_url || '' });
    setEditId(p.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить товар?')) return;
    await supabase.from('products').delete().eq('id', id);
    await fetchProducts();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('profiles').update(profileForm).eq('id', user!.id);
    await refreshProfile();
    setEditProfile(false);
  };

  if (loading) return <div className="flex items-center justify-center h-screen text-gray-400">Загрузка...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Мой кабинет</h1>
          <p className="text-gray-500 text-sm">{profile?.store_name}</p>
        </div>
        <button onClick={signOut} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
          Выйти
        </button>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-800">Контакты для покупателей</h2>
          <button onClick={() => setEditProfile(!editProfile)} className="text-indigo-600 text-sm hover:underline">
            {editProfile ? 'Отмена' : 'Изменить'}
          </button>
        </div>

        {editProfile ? (
          <form onSubmit={handleSaveProfile} className="space-y-3">
            <input
              value={profileForm.store_name}
              onChange={e => setProfileForm(p => ({ ...p, store_name: e.target.value }))}
              placeholder="Название магазина"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400"
            />
            <input
              value={profileForm.phone}
              onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="Номер телефона"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400"
            />
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700">
              Сохранить
            </button>
          </form>
        ) : (
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-gray-400">Магазин: </span>
              <span className="font-medium">{profile?.store_name}</span>
            </div>
            <div>
              <span className="text-gray-400">Телефон: </span>
              <span className="font-medium text-green-600">{profile?.phone}</span>
            </div>
          </div>
        )}
      </div>

      {/* Products */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800">Мои товары ({products.length})</h2>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700"
        >
          + Добавить товар
        </button>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">{editId ? 'Редактировать товар' : 'Новый товар'}</h3>
          <form onSubmit={handleSaveProduct} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="Название товара"
                required
                className="col-span-2 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400"
              />
              <input
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                placeholder="Цена (₽)"
                type="number"
                required
                min="1"
                className="border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400"
              />
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400 bg-white"
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <input
                value={form.image_url}
                onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
                placeholder="Ссылка на фото (необязательно)"
                className="col-span-2 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400"
              />
              <textarea
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Описание товара"
                rows={3}
                className="col-span-2 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-400 resize-none"
              />
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 disabled:opacity-60">
                {saving ? 'Сохранение...' : 'Сохранить'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditId(null); }} className="text-gray-400 hover:text-gray-600 text-sm px-4">
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products list */}
      {products.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center text-gray-400">
          <div className="text-4xl mb-2">📦</div>
          <p>У вас пока нет товаров</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm p-4 flex gap-4">
              {p.image_url ? (
                <img src={p.image_url} alt={p.name} className="w-20 h-20 object-cover rounded-xl bg-gray-100 flex-shrink-0" />
              ) : (
                <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">📦</div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{p.name}</h3>
                <p className="text-xs text-indigo-500 mt-0.5">{p.category}</p>
                <p className="text-lg font-bold text-gray-900 mt-1">{Number(p.price).toLocaleString('ru-RU')} ₽</p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => handleEdit(p)} className="text-xs text-indigo-600 hover:underline">Изменить</button>
                <button onClick={() => handleDelete(p.id)} className="text-xs text-red-400 hover:text-red-600">Удалить</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
