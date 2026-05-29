import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bloomink';
    console.log(`Connecting to MongoDB at: ${connStr}...`);
    
    // Configure mongoose to connect
    const conn = await mongoose.connect(connStr);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Ensure MongoDB is installed and running on your local machine.');
    console.log('Starting application in Mock/In-Memory Mode fallback or retrying...');
    // We will let the server run but DB operations will fail unless MongoDB starts.
    // However, if the user starts MongoDB later, it will be fine.
    // We can also retry connection in the background.
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
