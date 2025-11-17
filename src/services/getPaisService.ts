import { paisesDB } from '../data/info'

//Función para obtener el nombre del pais mediante una promesa
export function getPais(id : number) : Promise<string> {
  console.log('----------------------------------------------');
  console.log('Llamando a función getPais();');
  console.log('----------------------------------------------');

  const promesa : Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      const pais = paisesDB.find(pais => pais.id === Number(id))?.nombre;
      if(pais) {
        resolve(pais);
      }else {
        reject(`El país con ID ${id} no existe.`)
      }
    },800);
  });
  return promesa;
}