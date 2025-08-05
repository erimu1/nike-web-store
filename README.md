# Nike Web Store

A modern, responsive React-based Nike web store built with React Router and featuring a clean, professional design.

## Features

- **Product Catalog**: Browse Nike products across different categories (Basketball, Running, Lifestyle, Skateboarding)
- **Product Filtering**: Filter products by category
- **Product Details**: Detailed product pages with size selection
- **Shopping Cart**: Add items to cart, adjust quantities, and view totals
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, Nike-inspired design with smooth animations

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd nike-web-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with cart icon
│   ├── Hero.js            # Hero section with call-to-action
│   ├── Products.js        # Product grid with filtering
│   ├── ProductDetail.js   # Individual product detail page
│   ├── Cart.js            # Shopping cart functionality
│   └── Footer.js          # Footer component
├── data/
│   └── products.js        # Product data
├── App.js                 # Main app component with routing
├── index.css              # Global styles
└── index.js               # App entry point
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## Adding Images

Image placeholders are included throughout the application. To add actual product images:

1. Create an `images` folder in the `public` directory
2. Add your product images with consistent naming (e.g., `product-1.jpg`, `product-2.jpg`)
3. Update the image references in the components

## Customization

### Adding New Products

Edit `src/data/products.js` to add new products:

```javascript
{
  id: 13,
  name: "Your Product Name",
  category: "Category",
  price: 99,
  description: "Product description..."
}
```

### Styling

The main styles are in `src/index.css`. The design follows Nike's brand colors and typography principles.

## Technologies Used

- React 18
- React Router DOM
- CSS3 with Flexbox and Grid
- Modern JavaScript (ES6+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes only. Nike and all Nike product names are trademarks of Nike, Inc.
