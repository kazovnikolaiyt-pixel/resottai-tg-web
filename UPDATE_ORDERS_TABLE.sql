-- ============================================
-- ОБНОВЛЕНИЕ ТАБЛИЦЫ ORDERS ДЛЯ КОРЗИНЫ
-- ============================================

-- Добавляем новые поля в таблицу orders
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS quantity INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS price NUMERIC;

-- Обновляем существующие записи (если есть)
UPDATE orders SET quantity = 1 WHERE quantity IS NULL;

-- Просмотр обновленной структуры
SELECT * FROM orders LIMIT 5;
