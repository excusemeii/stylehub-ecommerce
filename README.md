# StyleHub - E-commerce Fashion Store

A modern, responsive e-commerce website built with Next.js 15, TypeScript, and Tailwind CSS. Features a complete shopping experience with product catalog, filtering, search, and shopping cart functionality.

## 🚀 Features

### Core Functionality
- **Product Catalog**: 18 carefully curated men's and women's clothing items
- **Advanced Filtering**: Filter by category (Men's/Women's/All)
- **Search Functionality**: Real-time search across product names and descriptions
- **Sorting Options**: Sort by name, price (low to high, high to low), and rating
- **Shopping Cart**: Add/remove items, update quantities, view totals
- **Responsive Design**: Mobile-first design that works on all devices

### Product Features
- **Men's Clothing (8 items)**:
  - Classic White T-Shirt ($29.99)
  - Slim Fit Denim Jeans ($79.99)
  - Premium Leather Jacket ($199.99)
  - Classic Polo Shirt ($49.99)
  - Comfort Hoodie ($69.99)
  - Formal Dress Shirt ($59.99)
  - Cargo Pants ($89.99)
  - Wool Blend Sweater ($79.99)

- **Women's Clothing (10 items)**:
  - Floral Summer Dress ($89.99)
  - High-Waist Skinny Jeans ($69.99)
  - Silk Blouse ($49.99)
  - Soft Cardigan ($59.99)
  - Elegant Maxi Dress ($99.99)
  - Trendy Crop Top ($34.99)
  - Versatile Midi Skirt ($54.99)
  - Chic Jumpsuit ($79.99)
  - Basic Tank Top ($24.99)
  - Professional Blazer ($129.99)

### Technical Features
- **Next.js 15**: Latest version with App Router
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Context API**: State management for cart and notifications
- **Custom Hooks**: Reusable logic for cart operations
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd stylehub-ecommerce
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1280px and up

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Secondary**: Purple gradient
- **Success**: Green (#28a745)
- **Warning**: Yellow (#ffc107)
- **Danger**: Red (#dc3545)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold weights (600-800)
- **Body**: Regular weight (400)

### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Cards**: Rounded corners with shadow effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Sticky header with smooth scrolling

## 🔧 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── FilterBar.tsx        # Product filters
│   ├── ProductGrid.tsx      # Product display
│   ├── CartSidebar.tsx      # Shopping cart
│   └── Footer.tsx           # Site footer
├── context/
│   ├── CartContext.tsx      # Cart state management
│   └── NotificationContext.tsx # Notification system
├── data/
│   └── products.ts          # Product data
└── types/
    └── product.ts           # TypeScript interfaces
```

## 🛒 Shopping Cart Features

- **Add to Cart**: Click any "Add to Cart" button
- **View Cart**: Click the cart icon in the header
- **Update Quantities**: Use +/- buttons in cart sidebar
- **Remove Items**: Click trash icon to remove items
- **Clear Cart**: Remove all items at once
- **Real-time Updates**: Cart count updates instantly

## 🔍 Search & Filter Features

- **Category Filter**: Filter by Men's, Women's, or All products
- **Search**: Real-time search across product names and descriptions
- **Sorting**: Sort by name, price (low to high, high to low), or rating
- **Active Filters**: See and clear active filters
- **Results Count**: See how many products match your criteria

## 📱 Mobile Experience

- **Touch-friendly**: Large buttons and touch targets
- **Swipe Navigation**: Smooth scrolling and interactions
- **Responsive Images**: Optimized for different screen sizes
- **Mobile Menu**: Collapsible navigation for mobile devices

## 🎯 Future Enhancements

- [ ] User authentication and accounts
- [ ] Product detail pages
- [ ] Checkout process
- [ ] Payment integration
- [ ] Order history
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] SEO optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide React for the beautiful icons
- Unsplash for placeholder images

---

**StyleHub** - Discover Your Perfect Style! 👕✨
