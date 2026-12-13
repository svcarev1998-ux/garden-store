
const API_URL = 'http://localhost:3333'

export async function getProducts() {
  const response = await fetch(`${API_URL}/products/all`)

  if (!response.ok) {
    throw new Error('Не удалось загрузить товары')
  }

  return response.json()
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories/all`)

  if (!response.ok) {
    throw new Error('Не удалось загрузить категории')
  }

  return response.json()
}
