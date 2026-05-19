import mongoose from "mongoose";

const ejemploSchema = new mongoose.Schema(
    {
        nombre: String,
        categoria: String,
        descripcion: String,
        estado: String,
        origenPrueba: String,
        fechaPrueba: {
            type: Date,
            default: Date.now
        },
        apellido: String,
        edad: Number,
        contacto: Array
    },
    { collection: "ejemplos" }
);

const Ejemplo = mongoose.model("Ejemplo", ejemploSchema);

export default Ejemplo;
