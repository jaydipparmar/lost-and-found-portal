// Quick MongoDB Connection Test Script
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB connection...');
    console.log('📍 Connection string:', process.env.MONGODB_URI?.replace(/\/\/.*@/, '//***:***@') || 'NOT SET');
    
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus-lost-found');
    
    console.log('✅ Successfully connected to MongoDB!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('🔌 Port:', mongoose.connection.port);
    
    await mongoose.connection.close();
    console.log('✅ Connection closed successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection failed!');
    console.error('Error:', error.message);
    console.log('\n💡 Solutions:');
    console.log('1. If using local MongoDB: Make sure MongoDB service is running');
    console.log('2. If using MongoDB Atlas: Check connection string and IP whitelist');
    console.log('3. Verify MONGODB_URI in .env file is correct');
    process.exit(1);
  }
};

testConnection();
