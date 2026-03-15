


//CONFIGURAR LA CAPA DE VISTAS.
//=============================


export function renderizarSuperheroes(superheroe) {
    return {
        Nombre: superheroe.nombreSuperheroe,
        'Nombre Real': superheroe.nombreReal,
        Edad: superheroe.edad,
        'Planeta de Origen': superheroe.planetaOrigen,
        Debilidad: superheroe.debilidad,
        Poderes: superheroe.poderes,
        Aliados: superheroe.aliados,
        Enemigos: superheroe.enemigos,
    };
}


export function renderizarSuperheroesLista(superheroes) {
    return superheroes.map(superheroe => renderizarSuperheroes(superheroe));
}