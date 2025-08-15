import { conection } from "./conection.js";

export async function listarMotos(){

    const comando = "select * from trabalhos_motos";

    let [registros] = await conection.query(comando)
    return registros;


}

export async function filtrarNome(nome) {

    const comando = 
    
    `select * from trabalhos_motos
    where modelo like ?`

    let [registros] = await conection.query(comando, ['%' + nome + '%'])
    return registros;
}

export async function consultarId(id){

    const comando =

    `select * from trabalhos_motos
    where id = ?`

    let [registros] = await conection.query(comando, [id])
    return registros[0];
}

export async function inserirMotos(novoMoto){

    const comando = "insert into trabalhos_motos (placa_moto, modelo, descricao_trabalho, data_entrada, status, valor) values (?,?,?,?,?,?)"

    let [resultado] = await conection.query( comando , [novoMoto.placa_moto, novoMoto.modelo, novoMoto.descricao_trabalho, novoMoto.data_entrada, novoMoto.status, novoMoto.valor])
    return resultado.insertId;
    
}

export async function atualizarMotos(id, novosDados ){

    const valores = [novosDados.modelo, novosDados.descricao_trabalho, novosDados.data_entrada, novosDados.status, novosDados.valor, id]

    const comando = 

    `update trabalhos_motos
    set modelo = ?,
    descricao_trabalho = ?,
    data_entrada = ?,
    status = ?,
    valor = ?
    where id = ?`

    let [registros] = await conection.query(comando, valores);

}

export async function deletarMoto(id){

    const comando = 

    `delete from trabalhos_motos
    where id = ?`

    let [registros] = await conection.query(comando, [id]);
}