require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function seedDatabase() {
    try {
        await client.connect();
        console.log('✅ Conectado a MongoDB Atlas');

        const db = client.db('cse341_db');
        const collection = db.collection('professionals');

        // Verificar si ya hay datos
        const count = await collection.countDocuments();
        if (count > 0) {
            console.log(`⚠️ La colección ya tiene ${count} documento(s)`);
            await client.close();
            return;
        }

        // Datos a insertar (la misma estructura que usabas antes)
        const professionalData = {
            professionalName: "Enrique Guardado",
            base64Image: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
            nameLink: {
                firstName: "Enrique",
                url: "https://github.com/Silverkike"
            },
            primaryDescription: "I am a student who is passionate about web development and backend services.",
            workDescription1: "I love building robust and efficient APIs with Node.js.",
            workDescription2: "I am currently completing my certificate in Web Development.",
            linkTitleText: "Find me on my social media:",
            linkedInLink: {
                text: "My LinkedIn Profile",
                link: "https://www.linkedin.com/in/enrique-guardado-3496a78a/?locale=en"
            },
            githubLink: {
                text: "My GitHub Profile",
                link: "https://github.com/Silverkike"
            }
        };

        // Insertar el documento
        const result = await collection.insertOne(professionalData);
        console.log(`✅ Documento insertado exitosamente con ID: ${result.insertedId}`);

    } catch (error) {
        console.error('❌ Error al insertar datos:', error);
    } finally {
        await client.close();
        console.log('🔌 Conexión cerrada');
    }
}

seedDatabase();