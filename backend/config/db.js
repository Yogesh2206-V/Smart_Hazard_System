import mongoose from 'mongoose';

const mongoURI =
  process.env.MONGODB_URI ||
  `mongodb://${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 27017}/${process.env.DB_NAME || 'hazard_system'}`;

export async function verifyDatabaseConnection() {
  try {
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
}

export default mongoose;