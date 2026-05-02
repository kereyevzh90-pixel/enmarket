-- Профили продавцов
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  store_name text not null,
  phone text not null,
  created_at timestamp with time zone default now()
);

-- Товары продавцов
create table products (
  id bigint generated always as identity primary key,
  seller_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  price numeric not null,
  description text,
  category text not null,
  image_url text,
  created_at timestamp with time zone default now()
);

-- Разрешаем читать всем
alter table profiles enable row level security;
alter table products enable row level security;

create policy "Profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);

create policy "Products are viewable by everyone" on products for select using (true);
create policy "Sellers can insert their own products" on products for insert with check (auth.uid() = seller_id);
create policy "Sellers can update their own products" on products for update using (auth.uid() = seller_id);
create policy "Sellers can delete their own products" on products for delete using (auth.uid() = seller_id);
