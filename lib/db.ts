// lib/mongodb.ts
//@ts-nocheck
import { MongoClient, MongoClientOptions } from 'mongodb'

const uri = process.env.DATABASE_URL
const options =  {
  useUnifiedTopology: true,
  useNewUrlParser: true,
} as MongoClientOptions;

let client
let clientPromise: Promise<MongoClient>;
const globalWithMongoClientPromise = global as typeof globalThis & {
  _mongoClientPromise: Promise<MongoClient>;
};
if (!process.env.DATABASE_URL) {
  throw new Error('Please add your Mongo URI to .env.local')
}
if (process.env.NODE_ENV === 'development') {
  if (!globalWithMongoClientPromise._mongoClientPromise) {
    client = new MongoClient(uri, options)
    globalWithMongoClientPromise._mongoClientPromise = client.connect()
  }
  clientPromise = globalWithMongoClientPromise._mongoClientPromise
} else {
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise
