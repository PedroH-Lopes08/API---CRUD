import { conection } from "./conection.js";

export async function listarLivros(){

    const comando = "select * from livros"

    const registro = await conection.query(comando)
    return registro;

}

export async function filtrarNome(nome){

    const comando = 

    `select * from livros
     where titulo like ?`

    let [registros] = await conection.query(comando, ['%' + nome + '%'])
    return registros;
}

export async function consultarId(id){

    const comando = 

    `select * from livros
     where id = ?`

    let [registros] = await conection.query(comando, [id])
    return registros[0];
}

export async function inserirLivros(novoLivro){

    const comando = "insert into livros (titulo, autor, ano_publicacao, genero, editora, preco) values (?, ?, ?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoLivro.titulo, novoLivro.autor, novoLivro.ano_publicacao, novoLivro.genero, novoLivro.editora, novoLivro.preco])
    return resultado.insertId;
}

export async function atualizarLivros(id, novosDados){

    const valores = [novosDados.titulo, novosDados.autor, novosDados.ano_publicacao, novosDados.genero, novosDados.editora, novosDados.preco, id]

    const comando =

    `upadate livros
     set titulo = ?,
     autor = ?,
     ano_publicacao = ?,
     genero = ?,
     editora = ?,
     preco = ?,
     where id = ?`

     let [registros] = await conection.query(comando, valores)
     
}

export async function deletarLivros(id){

    const comando = 

    `delete from livros
     where id = ?`

     let [registros] = await conection.query(comando, [id])
}