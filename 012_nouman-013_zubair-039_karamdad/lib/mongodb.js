const { MongoClient } = require('mongodb');

let cachedClient;
let cachedDatabase;

async function getDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured.');
  }

  if (cachedDatabase) return cachedDatabase;

  if (!cachedClient) {
    cachedClient = new MongoClient(process.env.MONGODB_URI);
  }

  await cachedClient.connect();
  cachedDatabase = cachedClient.db(process.env.MONGODB_DB_NAME || 'agriai');
  return cachedDatabase;
}

module.exports = { getDatabase };
