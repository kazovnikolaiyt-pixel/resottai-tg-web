# 🚀 Быстрый старт системы заказов

## 1️⃣ Создайте таблицу в Supabase

Откройте **SQL Editor** в Supabase и выполните:

```sql
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  dish_id INTEGER NOT NULL,
  dish_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert access" 
ON orders FOR INSERT 
TO anon 
WITH CHECK (true);

CREATE POLICY "Allow public read access" 
ON orders FOR SELECT 
TO anon 
USING (true);
```

## 2️⃣ Обновите страницу в браузере

Нажмите **F5** или **Ctrl+R**

## 3️⃣ Протестируйте

1. Нажмите кнопку **"Заказать"** на любом блюде
2. Введите email (например: `test@example.com`)
3. Нажмите **"Подтвердить заказ"**
4. Увидите alert: **"Спасибо! Вы оформили заказ на блюдо [название]"**
5. Кнопка изменится на **"Заказ оформлен"** (зеленая)

## 4️⃣ Проверьте в Supabase

1. Откройте **Table Editor** → **orders**
2. Увидите новую запись с вашим email

---

## ✅ Готово!

Система заказов полностью работает:
- ✅ Модальное окно
- ✅ Валидация email
- ✅ Сохранение в Supabase
- ✅ Предотвращение дубликатов
- ✅ Изменение кнопки после заказа

Подробная документация в файле **ORDER_SYSTEM_DOCS.md**
