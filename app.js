// ============================================
// SUPABASE INITIALIZATION
// ============================================
const SUPABASE_URL = 'https://jejutwxucfpbhhvkocft.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplanV0d3h1Y2ZwYmhodmtvY2Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwMjg4NDYsImV4cCI6MjA3NjYwNDg0Nn0.yzPmXmBY7aZHf2xG2cWhZ1GH-UVb-RLeoA5fBumdMIc';

// Инициализация Supabase клиента
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================
// MOBILE NAVIGATION
// ============================================
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
  burger.classList.toggle('open');
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// MENU DATA & RENDERING
// ============================================

// Локальные данные меню (fallback)
const MENU_ITEMS = [
  {id:'tom-yum',cat:'soups',name:'Том Ям',desc:'Кисло-острый суп с креветками, лемонграссом и галангалом',price:590,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=1200&auto=format&fit=crop',spicy:3,badge:'Хит'},
  {id:'tom-kha',cat:'soups',name:'Том Кха Гай',desc:'Кокосовый суп с курицей, галангалом и лаймом',price:540,img:'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',spicy:1},
  {id:'pad-thai',cat:'mains',name:'Пад Тай',desc:'Рисовая лапша с креветками, тамариндом, арахисом и лаймом',price:690,img:'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop',spicy:1,badge:'Рекомендуем'},
  {id:'green-curry',cat:'mains',name:'Зелёное карри',desc:'Ароматное карри с кокосовым молоком, тайским базиликом и овощами',price:720,img:'https://images.unsplash.com/photo-1604908176997-431664c7a3bb?q=80&w=1200&auto=format&fit=crop',spicy:4},
  {id:'massaman',cat:'mains',name:'Массаман карри',desc:'Нежное карри с картофелем, арахисом и пряностями юга Таиланда',price:740,img:'https://images.unsplash.com/photo-1674570870688-104c3b3f3ed5?q=80&w=1200&auto=format&fit=crop',spicy:2},
  {id:'som-tam',cat:'salads',name:'Сом Там',desc:'Хрустящий салат из зелёной папайи, лайма и чили',price:490,img:'https://images.unsplash.com/photo-1583577612013-4fecf0c01b42?q=80&w=1200&auto=format&fit=crop',spicy:3},
  {id:'larb-gai',cat:'salads',name:'Ларб Гай',desc:'Тёплый салат из курицы с мятой, рисовой крошкой и лаймом',price:520,img:'https://images.unsplash.com/photo-1576869644476-c47fcf8d1417?q=80&w=1200&auto=format&fit=crop',spicy:2},
  {id:'mango-sticky',cat:'desserts',name:'Манго со сладким рисом',desc:'Кокосовый клейкий рис, спелый манго и кунжут',price:450,img:'https://images.unsplash.com/photo-1632893751580-563f3fa50bd8?q=80&w=1200&auto=format&fit=crop',spicy:0},
  {id:'banana-rove',cat:'desserts',name:'Жарёные бананы',desc:'Хрустящие банановые ломтики с карамелью и кокосом',price:390,img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop',spicy:0},
  {id:'thai-tea',cat:'drinks',name:'Тайский чай',desc:'Черный чай с пряностями и сгущённым молоком со льдом',price:290,img:'https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=1200&auto=format&fit=crop',spicy:0},
  {id:'lemongrass-limeade',cat:'drinks',name:'Лемонграсс-лайм',desc:'Освежающий лимонад с лемонграссом и лаймом',price:270,img:'https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop',spicy:0},
];

const menuGrid = document.getElementById('menuGrid');
let currentMenuItems = [...MENU_ITEMS]; // Текущие данные меню

/**
 * Создаёт индикатор остроты блюда
 * @param {number} level - Уровень остроты (0-5)
 * @returns {HTMLElement} - DOM элемент с индикатором остроты
 */
function createSpicy(level = 0) {
  const wrap = document.createElement('div');
  wrap.className = 'spicy';
  for (let i = 0; i < 5; i++) { 
    const dot = document.createElement('span'); 
    if (i < level) dot.classList.add('on');
    wrap.appendChild(dot);
  }
  return wrap;
}

/**
 * Обработчик нажатия кнопки "Заказать"
 * @param {Object} item - Объект блюда
 */
function handleSelectDish(item) {
  console.log('Добавление в корзину:', item);
  addToCart(item);
  
  // Показываем уведомление
  showNotification(`${item.name} добавлен в корзину`);
  
  // Прокручиваем к корзине на мобильных
  if (window.innerWidth <= 900) {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Отрисовывает меню по выбранной категории
 * @param {string} cat - Категория меню
 */
function render(cat = 'soups') {
  menuGrid.innerHTML = '';
  const items = currentMenuItems.filter(m => (m.cat === cat || m.category === cat));
  
  if (items.length === 0) {
    menuGrid.innerHTML = '<p class="muted" style="text-align: center; grid-column: 1/-1;">Блюда не найдены</p>';
    return;
  }
  
  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card food-card';
    
    card.innerHTML = `
      <div class="media">
        <img src="${item.img || item.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}" 
             alt="${item.name}" 
             loading="lazy" />
        ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
      </div>
      <div class="content">
        <div class="row">
          <h3 class="heading-4">${item.name}</h3>
          <span class="price">${item.price.toLocaleString('ru-RU')} ₽</span>
        </div>
        <p class="muted">${item.desc || item.description || ''}</p>
        <div class="row align-center">
          <span class="label">Острота</span>
          <div class="spicy"></div>
        </div>
        <button class="btn btn-primary btn-select" data-item-id="${item.id}">Заказать</button>
      </div>
    `;
    
    // Заменяем placeholder остроты на реальный индикатор
    card.querySelector('.content .spicy').replaceWith(createSpicy(item.spicy || 0));
    
    // Добавляем обработчик кнопки "Выбрать"
    const selectBtn = card.querySelector('.btn-select');
    selectBtn.addEventListener('click', () => handleSelectDish(item));
    
    menuGrid.appendChild(card);
  });
}

// ============================================
// CATEGORY SWITCHING
// ============================================
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => { 
      c.classList.remove('active'); 
      c.setAttribute('aria-selected', 'false'); 
    });
    chip.classList.add('active');
    chip.setAttribute('aria-selected', 'true');
    render(chip.dataset.cat);
  });
});

// ============================================
// BOOKING BUTTON
// ============================================
document.getElementById('bookBtn').addEventListener('click', () => {
  alert('Спасибо! Мы свяжемся для подтверждения брони.');
});

// ============================================
// SUPABASE: ЗАГРУЗКА МЕНЮ ИЗ БД
// ============================================

/**
 * Загружает меню из Supabase
 * Ожидаемые поля в таблице menu: name, category, description, price, image_url
 */
async function loadMenuFromSupabase() {
  try {
    console.log('Загрузка меню из Supabase...');
    
    const { data, error } = await supabase
      .from('menu')
      .select('*');
    
    if (error) {
      console.error('Ошибка загрузки меню из Supabase:', error);
      console.log('Используются локальные данные');
      return;
    }
    
    if (data && data.length > 0) {
      console.log(`Загружено ${data.length} блюд из Supabase`);
      
      // Маппинг русских категорий на английские
      const categoryMap = {
        'Супы': 'soups',
        'Горячие блюда': 'mains',
        'Салаты': 'salads',
        'Десерты': 'desserts',
        'Напитки': 'drinks',
        'soups': 'soups',
        'mains': 'mains',
        'salads': 'salads',
        'desserts': 'desserts',
        'drinks': 'drinks'
      };
      
      // Преобразуем данные из Supabase в формат приложения
      currentMenuItems = data.map(item => ({
        id: item.id || item.name.toLowerCase().replace(/\s+/g, '-'),
        cat: categoryMap[item.category] || item.category || 'mains',
        name: item.name,
        desc: item.description || '',
        price: item.price || 0,
        img: item.image_url || 'https://via.placeholder.com/400x300?text=No+Image',
        spicy: item.spicy || 0,
        badge: item.badge || null
      }));
      
      // Перерисовываем меню с новыми данными
      const activeChip = document.querySelector('.chip.active');
      const activeCategory = activeChip ? activeChip.dataset.cat : 'soups';
      render(activeCategory);
      
      console.log('Меню успешно обновлено данными из Supabase');
    } else {
      console.log('В таблице menu нет данных, используются локальные данные');
    }
  } catch (err) {
    console.error('Неожиданная ошибка при загрузке меню:', err);
    console.log('Используются локальные данные');
  }
}

// ============================================
// INITIALIZATION
// ============================================

// Начальная отрисовка с локальными данными
render('soups');

// Загружаем данные из Supabase после загрузки страницы
loadMenuFromSupabase();

// ============================================
// CART FUNCTIONALITY
// ============================================

// Хранилище корзины в localStorage
const CART_STORAGE_KEY = 'siamTasteCart';

// Корзина (массив объектов с блюдами и количеством)
let cart = [];

/**
 * Загружает корзину из localStorage
 */
function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    cart = savedCart ? JSON.parse(savedCart) : [];
    updateCartUI();
  } catch (err) {
    console.error('Ошибка загрузки корзины:', err);
    cart = [];
  }
}

/**
 * Сохраняет корзину в localStorage
 */
function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    console.error('Ошибка сохранения корзины:', err);
  }
}

/**
 * Добавляет блюдо в корзину
 * @param {Object} dish - Объект блюда
 */
function addToCart(dish) {
  const existingItem = cart.find(item => item.id === dish.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      img: dish.img || dish.image_url,
      quantity: 1
    });
  }
  
  saveCart();
  updateCartUI();
}

/**
 * Удаляет блюдо из корзины
 * @param {string|number} dishId - ID блюда
 */
function removeFromCart(dishId) {
  cart = cart.filter(item => item.id !== dishId);
  saveCart();
  updateCartUI();
}

/**
 * Изменяет количество блюда в корзине
 * @param {string|number} dishId - ID блюда
 * @param {number} change - Изменение количества (+1 или -1)
 */
function updateQuantity(dishId, change) {
  const item = cart.find(item => item.id === dishId);
  
  if (item) {
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(dishId);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

/**
 * Очищает корзину
 */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

/**
 * Подсчитывает общую стоимость корзины
 * @returns {number}
 */
function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Подсчитывает общее количество товаров в корзине
 * @returns {number}
 */
function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Обновляет UI корзины
 */
function updateCartUI() {
  const cartItemsContainer = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  const cartTotal = document.getElementById('cartTotal');
  const cartCount = document.getElementById('cartCount');
  const floatingCartCount = document.getElementById('floatingCartCount');
  
  // Обновляем счетчики
  const count = getCartCount();
  cartCount.textContent = count;
  floatingCartCount.textContent = count;
  
  // Если корзина пуста
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="muted" style="text-align: center;">Корзина пуста</p>';
    cartSummary.style.display = 'none';
    return;
  }
  
  // Отображаем товары в корзине
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-item-id="${item.id}">
      <img src="${item.img || 'https://via.placeholder.com/80'}" alt="${item.name}" class="cart-item-img" />
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</p>
        <div class="cart-item-actions">
          <div class="cart-item-qty">
            <button class="cart-qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
            <span class="cart-qty-value">${item.quantity}</span>
            <button class="cart-qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
          </div>
          <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')">Удалить</button>
        </div>
      </div>
    </div>
  `).join('');
  
  // Обновляем итоговую сумму
  const total = getCartTotal();
  cartTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;
  cartSummary.style.display = 'block';
}

/**
 * Показывает уведомление
 * @param {string} message - Текст уведомления
 */
function showNotification(message) {
  // Создаем элемент уведомления
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: linear-gradient(90deg, var(--amber-500), #d83b2e);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0,0,0,.3);
    z-index: 1000;
    animation: slideInRight 0.3s ease;
    font-weight: 700;
  `;
  
  document.body.appendChild(notification);
  
  // Удаляем через 3 секунды
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Добавляем стили для анимации уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(notificationStyles);

// ============================================
// ORDER MODAL & CHECKOUT
// ============================================

/**
 * Валидация email
 * @param {string} email - Email для проверки
 * @returns {boolean}
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Модальное окно и элементы формы
const modal = document.getElementById('orderModal');
const modalOverlay = modal.querySelector('.modal-overlay');
const modalClose = modal.querySelector('.modal-close');
const modalDishName = document.getElementById('modalDishName');
const orderForm = document.getElementById('orderForm');
const emailInput = document.getElementById('emailInput');
const emailError = document.getElementById('emailError');
const cancelOrderBtn = document.getElementById('cancelOrder');

/**
 * Открывает модальное окно для оформления заказа
 */
function openCheckoutModal() {
  if (cart.length === 0) {
    alert('Корзина пуста! Добавьте блюда перед оформлением заказа.');
    return;
  }
  
  const itemsText = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
  modalDishName.textContent = `Оформление заказа`;
  emailInput.value = '';
  emailError.textContent = '';
  emailInput.classList.remove('error');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  setTimeout(() => emailInput.focus(), 100);
}

/**
 * Закрывает модальное окно
 */
function closeOrderModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

/**
 * Сохраняет заказ в Supabase
 * @param {string} email - Email пользователя
 * @returns {Promise}
 */
async function saveOrderToSupabase(email) {
  try {
    // Подготавливаем данные для вставки
    const orders = cart.map(item => ({
      dish_id: item.id,
      dish_name: item.name,
      email: email,
      quantity: item.quantity,
      price: item.price
    }));
    
    // Сохраняем все заказы
    const { data, error } = await supabase
      .from('orders')
      .insert(orders)
      .select();
    
    if (error) {
      throw error;
    }
    
    console.log('Заказы успешно сохранены в Supabase:', data);
    return data;
  } catch (err) {
    console.error('Ошибка сохранения заказа в Supabase:', err);
    throw err;
  }
}

// Обработчики событий для модального окна
modalOverlay.addEventListener('click', closeOrderModal);
modalClose.addEventListener('click', closeOrderModal);
cancelOrderBtn.addEventListener('click', closeOrderModal);

// Закрытие по Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeOrderModal();
  }
});

// Обработка отправки формы
orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (cart.length === 0) {
    alert('Корзина пуста!');
    return;
  }
  
  const email = emailInput.value.trim();
  
  // Валидация email
  if (!email) {
    emailError.textContent = 'Пожалуйста, введите email';
    emailInput.classList.add('error');
    return;
  }
  
  if (!validateEmail(email)) {
    emailError.textContent = 'Пожалуйста, введите корректный email';
    emailInput.classList.add('error');
    return;
  }
  
  // Очистка ошибок
  emailError.textContent = '';
  emailInput.classList.remove('error');
  
  // Блокируем кнопку отправки
  const submitBtn = orderForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Оформление...';
  
  try {
    // Сохраняем в Supabase
    await saveOrderToSupabase(email);
    
    // Закрываем модальное окно
    closeOrderModal();
    
    // Показываем успешное сообщение
    const itemsList = cart.map(item => `${item.name} x${item.quantity}`).join('\n');
    alert(`Спасибо! Ваш заказ оформлен:\n\n${itemsList}\n\nМы отправили подтверждение на ${email}`);
    
    // Очищаем корзину
    clearCart();
    
  } catch (err) {
    console.error('Ошибка при оформлении заказа:', err);
    alert('Произошла ошибка при оформлении заказа. Пожалуйста, попробуйте позже.');
  } finally {
    // Разблокируем кнопку
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});

// Валидация email в реальном времени
emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('error')) {
    emailInput.classList.remove('error');
    emailError.textContent = '';
  }
});

// Кнопка "Оформить заказ" в корзине
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', openCheckoutModal);
}

// Кнопки корзины в хедере и плавающая
const cartBtn = document.getElementById('cartBtn');
const floatingCartBtn = document.getElementById('floatingCartBtn');

if (cartBtn) {
  cartBtn.addEventListener('click', () => {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
  });
}

if (floatingCartBtn) {
  floatingCartBtn.addEventListener('click', () => {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
  });
}

// Загружаем корзину при загрузке страницы
loadCart();
