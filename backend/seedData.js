const mongoose = require('mongoose');
const Item = require('./models/Item');
require('dotenv').config();

// Sample data
const sampleItems = [
  {
    title: 'iPhone 13 Pro',
    description: 'Black iPhone 13 Pro with a cracked screen protector. Has a blue case with initials "JS" on the back.',
    category: 'Electronics',
    location: 'Library - 2nd Floor',
    contactInfo: 'john.smith@college.edu',
    type: 'lost',
    status: 'active'
  },
  {
    title: 'Red Nike Backpack',
    description: 'Red Nike backpack with laptop compartment. Contains textbooks for Computer Science courses.',
    category: 'Bags',
    location: 'Cafeteria',
    contactInfo: '555-0123',
    type: 'lost',
    status: 'active'
  },
  {
    title: 'Silver MacBook Air',
    description: 'Silver MacBook Air 13-inch with stickers on the lid. Found in the study room.',
    category: 'Electronics',
    location: 'Study Room B',
    contactInfo: 'mary.jones@college.edu',
    type: 'found',
    status: 'active'
  },
  {
    title: 'Blue Water Bottle',
    description: 'Blue Hydro Flask water bottle with dents on the bottom. Has a campus gym sticker.',
    category: 'Personal Items',
    location: 'Gym Locker Room',
    contactInfo: '555-0456',
    type: 'found',
    status: 'active'
  }
];

async function addSampleData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lostfound');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Item.deleteMany({});
    console.log('Cleared existing items');

    // Add sample items
    await Item.insertMany(sampleItems);
    console.log('Added sample items successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addSampleData();