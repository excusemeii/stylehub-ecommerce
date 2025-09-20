# StyleHub - E-commerce Fashion Store

A modern, responsive e-commerce website built with Next.js 15, TypeScript, and Tailwind CSS. Features a complete shopping experience with product catalog, filtering, search, and shopping cart functionality.

> **🤖 Built with Cursor AI** - This project showcases the power of AI-assisted development, demonstrating how modern AI tools like Cursor can accelerate the creation of professional, production-ready applications.

## 🌟 About This Project

This e-commerce website was developed using **Cursor AI**, an advanced AI-powered code editor that revolutionizes the development process. The collaboration between human creativity and AI assistance resulted in a fully functional, modern web application that would typically take weeks to build, completed in a fraction of the time.

### Why AI-Assisted Development Matters

In today's rapidly evolving tech landscape, embracing AI tools like Cursor AI is crucial for:

- **⚡ Accelerated Development**: Reduce development time from weeks to days
- **🎯 Enhanced Code Quality**: AI suggestions improve code structure and best practices
- **🚀 Rapid Prototyping**: Quickly iterate and test new ideas
- **📚 Continuous Learning**: AI tools help developers learn new technologies faster
- **🔧 Problem Solving**: Intelligent debugging and solution suggestions
- **💡 Innovation**: Focus on creative solutions while AI handles routine tasks

This project serves as a testament to how AI can democratize software development, making advanced web development accessible to developers of all skill levels.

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

## 🛠️ Development Process with Cursor AI

### How Cursor AI Accelerated This Project

1. **Project Setup**: Cursor AI helped initialize the Next.js 15 project with proper TypeScript and Tailwind CSS configuration
2. **Component Architecture**: AI-assisted in creating a scalable component structure with proper TypeScript interfaces
3. **State Management**: Implemented React Context API for cart and notification management with AI guidance
4. **UI/UX Design**: Leveraged AI to create modern, responsive designs inspired by Zara and H&M
5. **Interactive Features**: Built complex functionality like product modals, wishlist, and filtering with AI assistance
6. **Code Optimization**: AI helped optimize performance and ensure best practices throughout

### Key Benefits of Using Cursor AI

- **Rapid Iteration**: Quickly test and implement new features
- **Code Quality**: AI suggestions ensured clean, maintainable code
- **Learning**: Discovered new patterns and best practices through AI recommendations
- **Debugging**: AI helped identify and fix issues efficiently
- **Documentation**: Generated comprehensive README and code comments

## 🚀 Deployment Options

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Automatic deployments on every push
3. Built-in Next.js optimization

### Netlify
1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`

### Self-Hosting
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Cursor AI** for revolutionizing the development process
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide React for the beautiful icons
- The AI development community for pushing the boundaries of what's possible

## 🌐 Live Demo

Visit the live website: [https://stylehub-ecommerce.vercel.app](https://stylehub-ecommerce.vercel.app)

---

**StyleHub** - Discover Your Perfect Style! 👕✨

*Built with ❤️ and Cursor AI*
