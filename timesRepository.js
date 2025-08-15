import { conection } from "./conection.js";

export async function listarTime(){

    const comando = "select * from times_futebol";

    let [registro] = await conection.query(comando)
    return registro;

}

export async function filtraNome(nome){

    const comando =
    `select * from times_futebol
     where nome like ?`

     let [registros]= await conection.query(comando , ['%' + nome + '%'])
     return registros;
}

export async function consultarId(id){

    const comando  =
    `select * from times_futebol
     where id = ?`

     let [registros] = await conection.query(comando, [id])
     return registros[0];
}


export async function inserirTime(novoTime){

    let comando = "insert into times_futebol(nome, cidade, estado, pais, ano_fundacao, estadio, capacidade_estadio, tecnico, liga) values (?,?,?,?,?,?,?,?,?)";

    let [resultado] = await conection.query(comando , [novoTime.nome, novoTime.cidade, novoTime.estado, novoTime.pais, novoTime.ano_fundacao, novoTime.estadio, novoTime.capacidade_estadio, novoTime.tecnico, novoTime.liga])
    return resultado.insertId;
}


export async function atualizarTimes(id, novosDados){

    const valores = [novosDados.nome, novosDados.cidade, novosDados.estado, novosDados.pais, novosDados.ano_fundacao, novosDados.estadio, novosDados.capacidade_estadio, novosDados.tecnico, novosDados.liga, id]

    const comando = 

    `update times_futebol
     set nome =?,
     cidade = ?,
     estado = ?,
     pais = ?,
     ano_fundacao = ?,
     estadio = ?,
     capacidade_estadio = ?,
     tecnico = ?,
     liga = ?
     where id = ?`

     let [registros] = await conection.query(comando, valores);
 

}

export async function deletarTimes(id){

    const comando = 
    
    `delete from times_futebol
     where id = ?`

     let [registros] = await conection.query(comando,id);

}