

//CONFIGURACION DEL SERVIDOR.

import express from 'express';
import {connectDB} from './config/dbConfig.mjs';
import superHerosRoutes from './routes/superHeroRoutes.mjs';

const app = express();
const PORT = process.env.PORT || 3000;

//MIDDLEWARES PARA PARCEAR JSON.
app.use(express.json());

//Conexion a MongoDB.
connectDB();

//Configuracion de rutas.
app.use('/api', superHerosRoutes);

//Manejo de errores.
app.use((req, res) => {
    res.status(404).json({message: 'Endpoint no encontrado'});
});

//Iniciar el servidor.
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
