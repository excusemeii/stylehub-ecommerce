export interface Product {
  id: number
  name: string
  category: 'men' | 'women'
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  description: string
  image: string
  images?: string[]
  badge?: string
  sizes?: string[]
  colors?: string[]
  inStock: boolean
  featured?: boolean
}

export interface CartItem extends Product {
  quantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

export interface NotificationContextType {
  showNotification: (message: string, type?: 'success' | 'error' | 'info') => void
}
