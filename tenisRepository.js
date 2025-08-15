import { conection } from "./conection.js";

export async function listarTenis(){

    const comando = "select * from tenis2";

    let [registro] = await conection.query(comando)
    return registro;

}

export async function inserirTenis(novoTenis){

    let comando = "insert into tenis2 (nome, marca, cor, tamanho, preco, categoria, estoque) values (?,?,?,?,?,?,?)";

    let [resultado] = await conection.query(comando, [novoTenis.nome, novoTenis.marca, novoTenis.cor, novoTenis.tamanho, novoTenis.preco, novoTenis.categoria, novoTenis.estoque])
    return resultado.insertId;
}

export async function filtarNome(nome){

    const comando = `
    
    select * from tenis2
    where nome like ?`

    let [registros] = await conection.query (comando , ['%' + nome + '%'])
    return registros;
}

export async function consultarId(id) {

    const comando =
    
    `select * from tenis2
     where id = ?`

     let [registros] = await conection.query(comando, [id])
    return registros[0];
}


export async function atualizarTenis(id, novosDados) {
 
    const valores = [novosDados.nome, novosDados.marca, novosDados.cor, novosDados.tamanho, novosDados.preco, novosDados.categoria, novosDados.estoque, id]

    const comando =

    `update tenis2
     set nome = ?,
        marca = ?,
        cor = ?,
        tamanho =?,
        preco = ?,
        categoria = ?,
        estoque = ?
     where id =?`

    let [registros] = await conection.query  (comando, valores)
 
}

export async function deletarTenis(id){

    const comando =
    `delete from tenis2
     where id = ?`

     let [registros] = await conection.query(comando, [id]);
}