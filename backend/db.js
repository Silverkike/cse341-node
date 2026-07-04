require('dotenv').config(); // Carga las variables desde el archivo .env
const { MongoClient } = require('mongodb');

// Obtiene la URI desde el archivo .env
const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        console.log('✅ Conectado exitosamente a MongoDB Atlas');
        return client.db('cse341_db');
    } catch (error) {
        console.error('❌ Error al conectar a MongoDB:', error);
        throw error;
    }
}

module.exports = { connectDB };