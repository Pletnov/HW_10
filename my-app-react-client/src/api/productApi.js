// Усі запити до сервера зібрані в одному файлі.
// Компоненти нічого не знають про fetch і адресу API — вони просто викликають ці функції.
 
const API_URL = 'http://localhost:5001/api/product';
 
// Спільна функція для всіх запитів
async function request(url, options = {}) {
  let response;
 
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    // fetch падає сам, якщо сервер не запущено або немає мережі
    throw new Error('Не вдалося зʼєднатися з сервером. Перевірте, чи запущено API.');
  }
 
  const data = await response.json();
 
  // fetch НЕ вважає помилкою статуси 400, 404, 500 — перевіряємо самі
  if (!response.ok) {
    throw new Error(data.error?.message || data.message || 'Помилка запиту')
  }
 
  return data.data ?? data
}
 
// GET /api/product
export function getProducts() {
  return request(API_URL);
}

// POST /api/product
export function createProduct(product) {
    return request(API_URL, {
      method: 'POST',
      body: JSON.stringify(product),
    });
}

// DELETE /api/product/:id
export function deleteProduct(id) {
    return request(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
  }

// PATCH /api/product/:id
export function updateProduct(id, product) {
    return request(`${API_URL}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(product),
    });
  }