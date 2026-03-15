


//CONFIGURACION DE LAS RUTAS DE LOS SUPERHEROES.

import express from 'express';
import {
    obtenerSuperheroePorIdController,
    obtenerSuperheroesController,
    buscarSuperheroePortributoController,
    obtenerSuperheroesMayoresDe30Controller
} from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes', obtenerSuperheroesController);
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes/atributo/:atributo/:valor', buscarSuperheroePortributoController);
router.get('/heroes/mayores/30', obtenerSuperheroesMayoresDe30Controller);


export default router;