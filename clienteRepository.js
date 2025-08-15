import { conection } from "./conection.js";

export async function listarClientes(){

    const comando = "select * from clientes";

    let [registros] = await conection.query(comando)
    return registros;

}

export async function filtrarNome(nome){

    const comando =
    `select * from clientes
     where nome like ?`

     let [registros] = await conection.query(comando, ['%' + nome + '%'])
     return registros;
}

export async function consultarId(id){

    const comando =
    `select * from clientes
     where id = ?`

    let [registros] = await conection.query(comando, [id])
    return registros[0];
}

export async function inserirClientes(novoCliente){

    const comando = "insert into clientes (id_cliente, nome) values (?, ?)";

    let [resultado] = await conection.query (comando , [novoCliente.id_cliente, novoCliente.nome])

    return resultado.insertId;
}

export async function atualizarCliente(id, novosDados){

    const valores = [novosDados.id_cliente, novosDados.nome, id]

    const comando = 
    `uptade clientes
     set id_cliente =?,
     nome = ?,
     where id =?`

     let [registros] = await conection.query(comando, valores)
}

export async function deletarCliente(id){

    const comando =
    `delete from clientes
     where id =?`

     let [registros] = await conection.query(comando, id)
}