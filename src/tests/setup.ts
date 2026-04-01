import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { beforeAll, afterAll, afterEach } from 'vitest';
import { User } from '../models/User.js';
import { Column } from '../models/Column.js';
import { OF } from '../models/OF.js';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({
    instance: {
      dbName: 'visiplus_test',
    },
  });

  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });
}, 30000); 

afterEach(async () => {
  
  await User.deleteMany({});
  await Column.deleteMany({});
  await OF.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
  await mongoServer.stop();
});
