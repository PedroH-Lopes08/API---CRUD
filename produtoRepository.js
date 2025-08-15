import { conection } from "./conection.js";

export async function listarProdutos(){

    const comando = "select * from produtos";

    let [registro] = await conection.query(comando);
    return registro;

}

export async function filtrarNome(nome) {

    const comando=
    `select * from produtos
     where nome_produto like ?`

     let [registros] = await conection.query(comando , ['%' + nome + '%'])
     return registros;
}

export async function consultarId(id){

    const comando = 
    `select * from produtos
     where id_produto =?`

    let [registros] = await conection.query(comando, [id])
    return registros[0];
}


export async function inserirProdutos (novoProduto){

    let comando = "insert into produtos (id_produto, nome_produto, preco) values (?,?,?)";
    
    let [resultado] = await conection.query (comando, [novoProduto.id_produto, novoProduto.nome_produto, novoProduto.preco])
    return resultado.insertId;

}

export async function atualizarProduto(id, novosDados){

    const valores = [novosDados.id_produto, novosDados.nome_produto, novosDados.preco, id]
    
    const comando =
    `update produtos
     set id_produto = ?,
     nome_produto =?,
     preco = ?
     where id_produto = ?`
    
    let [registros] = await conection.query(comando, valores)
}

export async function deletarCliente(id){

    const comando =
    `delete from produtos
     where id_produto =?`

     let [registros] = await conection.query(comando, [id])
}


