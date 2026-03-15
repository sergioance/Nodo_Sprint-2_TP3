


//CREAR EL CONTROLADOR DE SUPERHEROES
//===================================

import {
    obtenerSuperheroePorId,
    obtenerSuperheroes,
    buscarSuperheroePortributo,
    obtenerSuperheroesMayoresDe30
} from '../services/superheroesService.mjs';
import {
    renderizarSuperheroes,
    renderizarSuperheroesLista,
} from '../views/responseView.mjs';


//Controlador para obtener un superhéroe por ID.
export async function obtenerSuperheroePorIdController(req,res) {
    try {
        const id = req.params.id;
        const superheroe = await obtenerSuperheroePorId(id);
        if (!superheroe) {
            return res.status(404).send({ message: 'Superhéroe no encontrado' });
        }
        const superheroeFormateado = renderizarSuperheroes(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ message: 'Error al obtener el superhéroe', error: error.message });
    }
}


//Controlador para obtener todos los superhéroes.
export async function obtenerSuperheroesController(req,res) {
    try {
        const superheroes = await obtenerSuperheroes();
        const superheroesFormateados = renderizarSuperheroesLista(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ message: 'Error al obtener los superhéroes', error: error.message });
    }
}

//Controlador para buscar superhéroes por un atributo específico.
export async function buscarSuperheroePortributoController(req,res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroePortributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send({ message: 'No se encontraron superhéroes con ese atributo' });
        }
        const superheroesFormateados = renderizarSuperheroesLista(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ message: 'Error al buscar superhéroes', error: error.message });
    }
}

//Controlador para obtener superhéroes mayores de 30 años.
export async function obtenerSuperheroesMayoresDe30Controller(req,res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send({ message: 'No se encontraron superhéroes mayores de 30 años' });
        }
        const superheroesFormateados = renderizarSuperheroesLista(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ message: 'Error al obtener los superhéroes mayores de 30 años', error: error.message });
    }
}