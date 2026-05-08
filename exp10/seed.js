require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 299.99,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    stock: 50
  },
  {
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with health tracking, GPS, and cellular connectivity.',
    price: 399.99,
    imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    stock: 30
  },
  {
    name: 'Ultra-Slim Laptop',
    description: 'Powerful and lightweight laptop for professionals on the go.',
    price: 1299.99,
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
    stock: 15
  },
  {
    name: 'Minimalist Mechanical Keyboard',
    description: 'Sleek mechanical keyboard with customizable RGB lighting and tactile switches.',
    price: 149.99,
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
    stock: 100
  },
  {
    name: 'Professional Camera Lens',
    description: 'High-resolution lens for stunning photography with deep bokeh.',
    price: 899.99,
    imageUrl: 'https://images.unsplash.com/photo-1617005082833-1eb5856b3b55?auto=format&fit=crop&w=800&q=80',
    stock: 20
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Comfortable office chair with lumbar support and adjustable armrests.',
    price: 249.99,
    imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80',
    stock: 45
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert new products
    await Product.insertMany(products);
    console.log('Successfully seeded database with dummy products');
    
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  });
