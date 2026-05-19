import "dotenv/config";
import mongoose from "mongoose";

let isConnected = false;

const conectarMongoDB = async () => {
    if (isConnected) {
        return;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI no esta definida en el archivo .env");
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log(`MongoDB conectado correctamente a la base de datos ${mongoose.connection.name}`);
    } catch (error) {
        isConnected = false;
        console.error("Error conectando a MongoDB:", error.message);
        throw error;
    }
};

const db = mongoose.connection;
db.on("error", (error) => {
    isConnected = false;
    console.error("Error en la conexion a MongoDB", error);
});

db.on("disconnected", () => {
    isConnected = false;
    console.warn("Conexion a MongoDB perdida");
});

process.on("SIGINT", async () => {
    await mongoose.connection.close();
    process.exit(0);
});

export { conectarMongoDB, isConnected };
