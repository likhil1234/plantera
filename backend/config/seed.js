const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config();

const products = [
  {
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    description: "A stunning tropical plant with large, split leaves. Perfect for adding a tropical vibe to your home.",
    price: 35,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
    stock: 25,
    plantingTips: "Place in bright, indirect light. Water when top 2 inches of soil are dry.",
  },
  {
    name: "Snake Plant",
    category: "Indoor Plants",
    description: "Low-maintenance plant that purifies air. Ideal for beginners and low-light spaces.",
    price: 22,
    image: "https://images.unsplash.com/photo-1593482892290-c86aedb1291b?w=500",
    stock: 40,
    plantingTips: "Thrives in any light condition. Water every 2-3 weeks.",
  },
  {
    name: "Golden Pothos",
    category: "Indoor Plants",
    description: "Trailing vine plant with heart-shaped leaves. Grows quickly and is very forgiving.",
    price: 18,
    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=500",
    stock: 35,
    plantingTips: "Tolerates low light. Water when soil feels dry to touch.",
  },
  {
    name: "Peace Lily",
    category: "Indoor Plants",
    description: "Elegant flowering plant with white blooms. Excellent air purifier.",
    price: 28,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=500",
    stock: 15,
    plantingTips: "Keep soil moist. Prefers indirect light and high humidity.",
  },
  {
    name: "Rose Bush",
    category: "Outdoor Plants",
    description: "Classic red roses perfect for your garden. Blooms throughout spring and summer.",
    price: 45,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
    stock: 12,
    plantingTips: "Needs full sun (6+ hours). Water deeply twice a week.",
  },
  {
    name: "Lavender Plant",
    category: "Outdoor Plants",
    description: "Fragrant purple flowers. Great for gardens and attracts pollinators.",
    price: 25,
    image: "https://images.unsplash.com/photo-1611251135414-9c0d27eebf96?w=500",
    stock: 30,
    plantingTips: "Full sun required. Water sparingly, prefers dry soil.",
  },
  {
    name: "Tomato Plant",
    category: "Outdoor Plants",
    description: "Organic heirloom tomato plant. Produces delicious red tomatoes.",
    price: 15,
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=500",
    stock: 20,
    plantingTips: "Full sun and regular watering. Support with stakes or cages.",
  },
  {
    name: "Ceramic Plant Pot - White",
    category: "Accessories",
    description: "Modern minimalist ceramic pot with drainage hole. 6-inch diameter.",
    price: 12,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    stock: 50,
  },
  {
    name: "Organic Fertilizer",
    category: "Accessories",
    description: "All-purpose organic plant food. 2 lb bag, lasts 3-4 months.",
    price: 14,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500",
    stock: 60,
  },
  {
    name: "Garden Tool Set",
    category: "Accessories",
    description: "5-piece stainless steel tool set with ergonomic handles. Includes trowel, rake, and more.",
    price: 32,
    image: "https://images.unsplash.com/photo-1617576683093-6ab8912d7152?w=500",
    stock: 18,
  },
  {
    name: "Watering Can - Copper",
    category: "Accessories",
    description: "Stylish copper watering can with long spout. 1.5-gallon capacity.",
    price: 28,
    image: "https://images.unsplash.com/photo-1563171084-d49e54021584?w=500",
    stock: 22,
  },
  {
    name: "Succulent Collection",
    category: "Indoor Plants",
    description: "Set of 4 assorted mini succulents. Perfect for small spaces.",
    price: 24,
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500",
    stock: 30,
    plantingTips: "Bright indirect light. Water every 2-3 weeks, let soil dry completely.",
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✓ MongoDB Connected');

    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    console.log('✓ Existing data cleared');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@plantera.com',
      password: 'admin123',
      role: 'admin',
    });

    const customer = await User.create({
      name: 'John Doe',
      email: 'customer@plantera.com',
      password: 'customer123',
      role: 'customer',
    });

    console.log('✓ Users created');
    console.log('  Admin: admin@plantera.com / admin123');
    console.log('  Customer: customer@plantera.com / customer123');

    const createdProducts = await Product.insertMany(products);
    console.log(`✓ ${createdProducts.length} products created`);

    const product1 = await Product.findOne({ name: 'Monstera Deliciosa' });
    product1.reviews.push({
      user: customer._id,
      name: customer.name,
      rating: 5,
      comment: 'Beautiful plant! Arrived in perfect condition.',
    });
    await product1.save();

    const product2 = await Product.findOne({ name: 'Snake Plant' });
    product2.reviews.push({
      user: customer._id,
      name: customer.name,
      rating: 5,
      comment: 'Super easy to care for! Looks great in my office.',
    });
    await product2.save();

    console.log('✓ Sample reviews added');

    console.log('\n✅ Database seeded successfully!');
    console.log('\nYou can now:');
    console.log('1. Start the server: npm run dev');
    console.log('2. Login as admin or customer');
    console.log('3. Browse products and test features');

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
