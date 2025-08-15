import { conection } from "./conection.js";

export async function listarVendas(){

    const comando = "select * from vendas";

    let [registro] = await conection.query(comando);
    return registro;
}

export async function filtrarVenda(venda){

    const comando =
    `select * from vendas 
     where data_venda like ?`

    let [registros] =await conection.query(comando, ['%' + venda + '%'])
    return registros;

}

export async function consultarId(id){

    const comando = 
    `select * from vendas
     where id_venda =?`

     let [registros] = await conection.query(comando, [id])
     return registros[0];

}

export async function inserirVendas(novoVenda){

    let comando = "insert into vendas (id_venda, data_venda, id_cliente, id_produto) values (?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoVenda.id_venda, novoVenda.data_venda, novoVenda.id_cliente, novoVenda.id_produto])
    return resultado.insertId;

}

export async function atualizarVenda(id, novasVendas){

    const valores = [novasVendas.data_venda, novasVendas.id_cliente, novasVendas.id_produto, id]

    const comando =
    `update vendas
     set data_venda =?,
     id_cliente = ?,
     id_produto =?
     where id_venda =?`

     let [registros] = await conection.query(comando, valores)
}

export async function deletarVenda(id){

    const comando = 
    `delete from vendas
    where id_venda =?`

    let [registros] = await conection.query(comando, [id])
}

