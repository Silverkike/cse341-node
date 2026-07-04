// 1. Importar dependencias
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
require('dotenv').config();

// 2. Crear la aplicación Express
const app = express();
const port = 8080;

// 3. Middleware
app.use(cors());
app.use(express.json());

// 4. Conexión a MongoDB
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);
let db;

// Conectar a MongoDB al iniciar
async function startServer() {
    try {
        await client.connect();
        console.log('✅ Conectado a MongoDB Atlas');
        db = client.db('cse341_db');

        // Iniciar el servidor solo después de conectar a MongoDB
        app.listen(port, () => {
            console.log(`✅ Servidor corriendo en http://localhost:${port}`);
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        process.exit(1);
    }
}

// 5. Endpoint GET /professional
app.get('/professional', async (req, res) => {
    try {
        const collection = db.collection('professionals');

        // Obtener el primer documento de la colección
        const professionalData = await collection.findOne();

        if (!professionalData) {
            return res.status(404).json({ message: 'No se encontró ningún profesional' });
        }

        // Enviar los datos desde MongoDB
        res.json(professionalData);
    } catch (error) {
        console.error('❌ Error al obtener datos:', error);
        res.status(500).json({ message: 'Error del servidor' });
    }
});

// 6. Iniciar el servidor
startServer();