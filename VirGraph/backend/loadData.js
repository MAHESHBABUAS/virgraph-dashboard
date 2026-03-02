// scripts/loadData.js
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import DataModel from '../models/DataModel.js';
import dotenv from 'dotenv';

dotenv.config();
const MONGO = process.env.MONGODB_URI || 'mongodb://localhost:27017/virgraph';
const FILE = path.join(process.cwd(), 'jsondata.json');

async function run() {
  try {
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ MongoDB Connected for loadData');

    if (!fs.existsSync(FILE)) {
      console.error('jsondata.json not found at', FILE);
      process.exit(1);
    }

    const raw = fs.readFileSync(FILE, 'utf-8');
    const docs = JSON.parse(raw);
    if (!Array.isArray(docs)) {
      console.error('jsondata.json must be an array of objects');
      process.exit(1);
    }

    // Option: drop existing collection to avoid duplicates
    await DataModel.deleteMany({});
    const inserted = await DataModel.insertMany(docs);
    console.log(`✅ Inserted ${inserted.length} records into MongoDB`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('loadData error', err);
    process.exit(1);
  }
}

run();
