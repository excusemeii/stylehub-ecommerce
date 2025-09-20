'use client'

import { Award, Users, Globe, Heart } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-gradient">StyleHub</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about bringing you the latest fashion trends while maintaining 
            the highest standards of quality and sustainability.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2024, StyleHub emerged from a simple belief: fashion should be accessible, 
              sustainable, and empowering. We started as a small team of fashion enthusiasts who 
              wanted to create a platform where style meets substance.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Today, we're proud to serve thousands of customers worldwide, offering carefully 
              curated collections that celebrate individuality while promoting responsible fashion choices.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Sustainable Fashion</h4>
                <p className="text-gray-600">Committed to ethical practices</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center text-8xl">
              👗
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl">
              ✨
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">50K+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">25+</h3>
            <p className="text-gray-600">Countries Served</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">100%</h3>
            <p className="text-gray-600">Quality Guaranteed</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">24/7</h3>
            <p className="text-gray-600">Customer Support</p>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gray-50 rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl">🌱</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Sustainability</h4>
              <p className="text-gray-600">
                We're committed to sustainable fashion practices, from sourcing to packaging.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl">💎</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Quality</h4>
              <p className="text-gray-600">
                Every piece is carefully selected for its quality, durability, and style.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl">🎨</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Creativity</h4>
              <p className="text-gray-600">
                We celebrate individuality and help you express your unique style.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
