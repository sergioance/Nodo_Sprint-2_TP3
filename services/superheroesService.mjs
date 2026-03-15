

//CREAR LA CAPA DE SERVICIOS PARA LOS SUPERHÉROES
//===============================================

import superheroesRepository from "../repositories/SuperHeroRepository.mjs";

// Función para obtener todos los superhéroes
export async function obtenerSuperheroePorId(id) {
    return await superheroesRepository.obtenerPorId(id);
}


//Funcion para obtener todos los superhéroes
export async function obtenerSuperheroes() {
    return await superheroesRepository.obtenerTodos();
}

//Funcion para buscar superhéroes por un atributo específico
export async function buscarSuperheroePortributo(atributo, valor) {
    return await superheroesRepository.buscarPorAtributo(atributo, valor);
}

//Funcion para obtener superhéroes mayores de 30 años
export async function obtenerSuperheroesMayoresDe30() {
    return await superheroesRepository.obtenerMayoresDe30();
}




