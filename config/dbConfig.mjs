
//CONFIGURACION A LA BASE DE DATOS MONGOOSE
//==========================================

import mongoose from 'mongoose'; 
export async function connectDB() {  
    try{  
        await mongoose.connect('mongodb+srv://grupo-19:grupo-19@cluster0.blryo.mongodb.net/NodeMod3Cohorte5');  
        console.log('Conexion exitosa a base  de datos Mongoose'); 
    }catch (error){  
        console.log('Error al conectarse a la base de datos de Mongoose:', error) 
        process.exit(1);  
    }
};



