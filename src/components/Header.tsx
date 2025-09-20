'use client'

import { useState } from 'react'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface HeaderProps {
  onCartClick: () => void
  onCategoryChange: (category: string) => void
  currentCategory: string
}

export default function Header({ onCartClick, onCategoryChange, currentCategory }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { getTotalItems } = useCart()

  const totalItems = getTotalItems()

  const navigation = [
    { name: 'Home', category: 'all' },
    { name: 'Men', category: 'men' },
    { name: 'Women', category: 'women' },
    { name: 'About', category: 'about' },
    { name: 'Contact', category: 'contact' },
  ]

  const handleNavigationClick = (category: string) => {
    if (category === 'about' || category === 'contact' || category === 'lookbook') {
      // Scroll to specific sections
      const targetSection = document.getElementById(category)
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' })
      }
      setIsMobileMenuOpen(false)
      return
    }
    
    onCategoryChange(category)
    setIsMobileMenuOpen(false)
    
    // Scroll to products section
    setTimeout(() => {
      const productsSection = document.getElementById('products')
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-700 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white flex items-center">
              <span className="mr-2">👕</span>
              StyleHub
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigationClick(item.category)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentCategory === item.category
                    ? 'text-primary-200 bg-white/20'
                    : 'text-white hover:text-primary-200 hover:bg-white/10'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden sm:block relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-md leading-5 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-500 transition-all duration-200 sm:text-sm"
              />
            </div>

            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-white hover:text-primary-200 transition-colors duration-200"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white hover:text-primary-200 transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary-700 rounded-lg mt-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigationClick(item.category)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    currentCategory === item.category
                      ? 'text-primary-200 bg-white/20'
                      : 'text-white hover:text-primary-200 hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile Search */}
              <div className="px-3 py-2">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-md leading-5 bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-500 transition-all duration-200 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
