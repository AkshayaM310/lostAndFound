const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Atlas connection successful!');
    
    // Test creating a sample item
    const Item = require('./models/Item');
    const testItem = new Item({
      title: 'Test Item',
      description: 'Testing MongoDB connection',
      category: 'Electronics',
      location: 'Library',
      contactInfo: 'test@example.com',
      type: 'lost'
    });
    
    await testItem.save();
    console.log('✅ Test item created successfully!');
    
    // Clean up test item
    await Item.findByIdAndDelete(testItem._id);
    console.log('✅ Test item cleaned up!');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
};

testConnection();