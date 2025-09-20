'use client'

import { useState } from 'react'
import { Heart, Share2, Download, X } from 'lucide-react'

interface LookbookItem {
  id: number
  title: string
  description: string
  image: string
  category: 'men' | 'women' | 'unisex'
  tags: string[]
}

const lookbookItems: LookbookItem[] = [
  {
    id: 1,
    title: "Urban Explorer",
    description: "Perfect for city adventures with a modern twist",
    image: "👔",
    category: "men",
    tags: ["Casual", "Urban", "Modern"]
  },
  {
    id: 2,
    title: "Summer Breeze",
    description: "Light and airy pieces for warm weather",
    image: "👗",
    category: "women",
    tags: ["Summer", "Light", "Elegant"]
  },
  {
    id: 3,
    title: "Business Professional",
    description: "Sharp and sophisticated for the workplace",
    image: "👔",
    category: "unisex",
    tags: ["Professional", "Formal", "Classic"]
  },
  {
    id: 4,
    title: "Weekend Vibes",
    description: "Relaxed and comfortable for leisure time",
    image: "👕",
    category: "unisex",
    tags: ["Casual", "Comfortable", "Weekend"]
  },
  {
    id: 5,
    title: "Evening Glamour",
    description: "Stunning pieces for special occasions",
    image: "👗",
    category: "women",
    tags: ["Evening", "Glamour", "Special"]
  },
  {
    id: 6,
    title: "Athletic Edge",
    description: "Performance meets style in activewear",
    image: "👕",
    category: "unisex",
    tags: ["Athletic", "Performance", "Style"]
  }
]

export default function LookbookSection() {
  const [selectedItem, setSelectedItem] = useState<LookbookItem | null>(null)
  const [activeCategory, setActiveCategory] = useState<'all' | 'men' | 'women' | 'unisex'>('all')

  const filteredItems = activeCategory === 'all' 
    ? lookbookItems 
    : lookbookItems.filter(item => item.category === activeCategory)

  const categories = [
    { id: 'all', name: 'All Looks', count: lookbookItems.length },
    { id: 'men', name: "Men's", count: lookbookItems.filter(item => item.category === 'men').length },
    { id: 'women', name: "Women's", count: lookbookItems.filter(item => item.category === 'women').length },
    { id: 'unisex', name: 'Unisex', count: lookbookItems.filter(item => item.category === 'unisex').length },
  ]

  return (
    <section id="lookbook" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Style <span className="text-gradient">Lookbook</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover curated looks and styling inspiration. Find your perfect outfit 
            combinations and get inspired by our fashion experts.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id as any)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Lookbook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Image */}
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-8xl">
                {item.image}
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-red-50 transition-colors duration-200">
                  <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                </button>
                <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-blue-50 transition-colors duration-200">
                  <Share2 className="h-5 w-5 text-gray-600 hover:text-blue-500" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-primary-600 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-500">Look #{item.id}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Create Your Look?</h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Browse our collection and find pieces that match your style. 
              Mix and match to create your perfect outfit.
            </p>
            <button
              onClick={() => {
                const productsSection = document.getElementById('products')
                if (productsSection) {
                  productsSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
            >
              Shop Collection
            </button>
          </div>
        </div>
      </div>

      {/* Lookbook Modal */}
      {selectedItem && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
            onClick={() => setSelectedItem(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Lookbook Detail</h2>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <X className="h-6 w-6 text-gray-500" />
                </button>
              </div>

              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-1/2 p-6">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-9xl">
                    {selectedItem.image}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 p-6">
                  <div className="space-y-6">
                    <div>
                      <span className="text-sm font-medium text-primary-600 uppercase tracking-wider">
                        {selectedItem.category}
                      </span>
                      <h3 className="text-3xl font-bold text-gray-900 mt-2">{selectedItem.title}</h3>
                      <p className="text-lg text-gray-600 mt-4">{selectedItem.description}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Style Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-4 py-2 bg-primary-100 text-primary-700 text-sm font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                        Shop This Look
                      </button>
                      <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                        <Download className="h-5 w-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
