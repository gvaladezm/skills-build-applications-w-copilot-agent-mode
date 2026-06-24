import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://127.0.0.1:27017/octofit_db';

export const connectToDatabase = async (): Promise<typeof mongoose> => {
  return mongoose.connect(MONGO_URI, {
    autoIndex: true,
  });
};

export const disconnectFromDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};
