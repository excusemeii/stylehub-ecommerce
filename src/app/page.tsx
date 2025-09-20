'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'
import FilterBar from '@/components/FilterBar'
import CartSidebar from '@/components/CartSidebar'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import LookbookSection from '@/components/LookbookSection'
import Footer from '@/components/Footer'
import { products } from '@/data/products'
import { Product } from '@/types/product'

export default function Home() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products)
  const [currentCategory, setCurrentCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [sortBy, setSortBy] = useState<string>('name')
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false)

  // Filter and sort products
  useEffect(() => {
    let filtered = products.filter(product => {
      const matchesCategory = currentCategory === 'all' || product.category === currentCategory
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [currentCategory, searchTerm, sortBy])

  const handleCategoryChange = (category: string) => {
    setCurrentCategory(category)
  }

  const handleSearchChange = (term: string) => {
    setSearchTerm(term)
  }

  const handleSortChange = (sort: string) => {
    setSortBy(sort)
  }

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onCartClick={toggleCart} 
        onCategoryChange={handleCategoryChange}
        currentCategory={currentCategory}
      />
      
      <main>
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <FilterBar
            currentCategory={currentCategory}
            onCategoryChange={handleCategoryChange}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />
          
          <ProductGrid products={filteredProducts} />
        </div>

        <LookbookSection />
        <AboutSection />
        <ContactSection />
      </main>
      
      <Footer />
      
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  )
}
