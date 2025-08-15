import { conection } from "./conection.js";

export async function listarAluno() {

    const comando = "select * from aluno";

    let [registro] =  await conection.query(comando)

    return registro;

}

export async function consultarId(id){

    const comando =
    `select * from aluno 
     where id = ?`

     let [registros] = await conection.query (comando, [id])
     return registros[0];
}

export async function filtrarNome(nome) {
    
    const comando = 
    `select * from aluno
    where nome like ?`

    let [registros] = await conection.query (comando, ['%' +nome+ '%'])
    return registros;
    
}

export async function inserirAluno(novoAluno) {

    let comando = "insert into aluno (nome, email, data_nascimento, curso_id ) values (?, ?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoAluno.nome, novoAluno.email, novoAluno.data_nascimento, novoAluno.curso_id ])

    return resultado.insertId;

}

export async function atualizarAluno(id, novosDados) {

    const valores= [novosDados.nome, novosDados.email, novosDados.data_nascimento,novosDados.curso_id, id]


    const comando=
    `update aluno
     set nome =?,
     email = ?,
     data_nascimento = ?,
     curso_id = ?,
     where id = ?`

    let [registros] = await conection.query (comando, valores)
    
}

export async function deletarAluno(id){

    const comando =
    `delete from aluno
     where id = ?`

    let [registros] = await conection.query(comando, [id])
}