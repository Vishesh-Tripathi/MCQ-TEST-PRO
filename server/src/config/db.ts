import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/braintico";
  
  // Optimize connection settings for better performance
  await mongoose.connect(uri, {
    maxPoolSize: 10, // Maximum number of connections in the pool
    minPoolSize: 2,  // Minimum number of connections
    serverSelectionTimeoutMS: 5000, // Timeout for server selection
    socketTimeoutMS: 45000, // Socket timeout
  });
  
  // Enable query profiling in development
  if (process.env.NODE_ENV === 'development') {
    mongoose.set('debug', true);
  }
  
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
}
