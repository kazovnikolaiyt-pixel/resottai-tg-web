-- ============================================
-- СОЗДАНИЕ ТАБЛИЦЫ ORDERS В SUPABASE
-- ============================================

-- 1. Создание таблицы orders
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  dish_id INTEGER NOT NULL,
  dish_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Создание индекса для быстрого поиска по email и dish_id
CREATE INDEX IF NOT EXISTS idx_orders_email_dish 
ON orders(email, dish_id);

-- 3. Включение Row Level Security (RLS)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 4. Создание политики для публичной вставки данных
-- Разрешаем анонимным пользователям добавлять заказы
CREATE POLICY "Allow public insert access" 
ON orders FOR INSERT 
TO anon 
WITH CHECK (true);

-- 5. Создание политики для публичного чтения данных
-- Разрешаем анонимным пользователям читать заказы
CREATE POLICY "Allow public read access" 
ON orders FOR SELECT 
TO anon 
USING (true);

-- 6. (Опционально) Создание уникального ограничения
-- Это предотвратит дублирование заказов на уровне БД
-- Раскомментируйте, если хотите использовать:
-- ALTER TABLE orders 
-- ADD CONSTRAINT unique_order_per_email_dish 
-- UNIQUE (email, dish_id);

-- ============================================
-- ПРОВЕРКА ДАННЫХ
-- ============================================

-- Просмотр всех заказов
SELECT * FROM orders ORDER BY created_at DESC;

-- Подсчет заказов по блюдам
SELECT dish_name, COUNT(*) as order_count 
FROM orders 
GROUP BY dish_name 
ORDER BY order_count DESC;

-- Просмотр заказов конкретного пользователя
-- SELECT * FROM orders WHERE email = 'user@example.com';
