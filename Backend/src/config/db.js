import mongoose from 'mongoose';

const connectDB = async () => {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error(
      'MONGODB_URI is not configured. Add your MongoDB Atlas connection string to Backend/.env.',
    );
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error(`MongoDB connection failed (${error.name || 'connection error'}).`);
    throw new Error(
      'Unable to connect to MongoDB. Check MONGODB_URI and your Atlas network access settings.',
    );
  }
};

export default connectDB;
