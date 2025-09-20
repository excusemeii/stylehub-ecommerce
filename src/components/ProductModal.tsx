'use client'

import { useState } from 'react'
import { X, Plus, Minus, Heart, Star, Share2, Truck, RotateCcw, Shield } from 'lucide-react'
import { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'
import { useNotification } from '@/context/NotificationContext'

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onAddToWishlist: (productId: number) => void
  isInWishlist: boolean
}

export default function ProductModal({ 
  product, 
  isOpen, 
  onClose, 
  onAddToWishlist, 
  isInWishlist 
}: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { showNotification } = useNotification()

  if (!product) return null

  const images = product.images || [product.image]
  const sizes = product.sizes || []
  const colors = product.colors || []

  const handleAddToCart = () => {
    if (sizes.length > 0 && !selectedSize) {
      showNotification('Please select a size', 'error')
      return
    }
    if (colors.length > 0 && !selectedColor) {
      showNotification('Please select a color', 'error')
      return
    }
    
    addToCart(product, quantity, selectedSize, selectedColor)
    showNotification(`${product.name} added to cart!`, 'success')
    onClose()
  }

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
      )
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      )
    }

    return stars
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Modal */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      } transition-opacity duration-300`}>
        <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <X className="h-6 w-6 text-gray-500" />
            </button>
          </div>

          <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
            {/* Image Gallery */}
            <div className="lg:w-1/2 p-6">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                <div className="w-full h-full flex items-center justify-center text-8xl">
                  {images[selectedImage]}
                </div>
              </div>
              
              {/* Thumbnail Images */}
              {images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? 'border-primary-500' : 'border-gray-200'
                      }`}
                    >
                      <div className="w-full h-full flex items-center justify-center text-2xl bg-gray-100">
                        {image}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="lg:w-1/2 p-6 overflow-y-auto">
              <div className="space-y-6">
                {/* Badge */}
                {product.badge && (
                  <div className={`inline-block badge ${
                    product.badge === 'Best Seller' ? 'badge-primary' :
                    product.badge === 'New' ? 'badge-success' :
                    product.badge === 'Premium' ? 'badge-warning' :
                    'badge-secondary'
                  }`}>
                    {product.badge}
                  </div>
                )}

                {/* Product Name */}
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                      <span className="text-sm font-medium text-green-600">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{product.description}</p>

                {/* Size Selection */}
                {sizes.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Size</h3>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border rounded-lg font-medium transition-colors duration-200 ${
                            selectedSize === size
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Selection */}
                {colors.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Color</h3>
                    <div className="flex flex-wrap gap-2">
                      {colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 py-2 border rounded-lg font-medium transition-colors duration-200 ${
                            selectedColor === color
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 ${
                      product.inStock
                        ? 'bg-primary-600 hover:bg-primary-700 text-white hover:shadow-lg transform hover:scale-105'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => onAddToWishlist(product.id)}
                      className={`flex-1 py-3 px-6 border rounded-lg font-medium transition-colors duration-200 ${
                        isInWishlist
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <Heart className={`h-5 w-5 inline mr-2 ${isInWishlist ? 'fill-current' : ''}`} />
                      {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                    </button>
                    <button className="flex-1 py-3 px-6 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200">
                      <Share2 className="h-5 w-5 inline mr-2" />
                      Share
                    </button>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Truck className="h-5 w-5 text-primary-600" />
                    <span>Free Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <RotateCcw className="h-5 w-5 text-primary-600" />
                    <span>Easy Returns</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Shield className="h-5 w-5 text-primary-600" />
                    <span>Secure Payment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
