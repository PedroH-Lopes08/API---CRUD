import { conection } from "./conection.js";

export async function listarCursos () {
    const comando = "select * from curso";
    let [registros] = await conection.query(comando)

    return registros;
   
}

export async function consultarId(id){

    const comando = `select * from curso
                      where id = ?`;

    let [registros] = await conection.query(comando, [id] )
    return registros[0];

}

export async function filtrarNome(nome) {

    const comando = `select * from curso
                      where nome like ?`

    let [registros] = await conection.query(comando, ['%' +nome+ '%']);
    return registros;
}



export async function inserirCurso(novoCurso) {

    const comando = "insert into curso (nome, carga_horaria, area)  values (?, ?, ?)"

    let [resultado] = await conection.query(comando, [novoCurso.nome, novoCurso.carga_horaria, novoCurso.area]);
    return resultado.insertId;
}

export async function atualizarCurso(id, novosDados) {

    const comando = `update curso
                     set nome = ?,
                     carga_horaria = ?,
                     area = ?,
                     where id =?`

    let [registros] = await conection.query(comando , [novosDados.nome, novosDados.carga_horaria, novosDados.area, id])

}

export async function deletarCurso(id){

    const comando = `delete from curso
                     where id = ?`

    let [registros] = await conection.query(comando,  [id])
}
