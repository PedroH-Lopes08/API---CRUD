import { conection } from "./conection.js";


export async function listarCarros(){

    const comando = "select * from carros1"

    const registro = await conection.query(comando)
    return registro;
}

export async function inserirCarros(novoCarro){

    const comando = "insert into carros1 (id, Valor, Placa, modelo, ano_fabricacao, cor, ar_condicionado) values (?,?,?,?,?,?,?)"

    let [resultado] = await conection.query(comando, [novoCarro.id, novoCarro.Valor, novoCarro.Placa, novoCarro.modelo, novoCarro.ano_fabricacao, novoCarro.cor, novoCarro.ar_condicionado])
    return resultado.insertId;
}

export async function atualizarCarros(id, novosDados){

    const comando = 
    `update carros1 
    set Valor = ?, 
    Placa = ?, 
    modelo = ?, 
    ano_fabricacao = ?, 
    cor = ?, 
    ar_condicionado = ? 
    where id = ?`

    const valores = [novosDados.Valor, novosDados.Placa, novosDados.modelo, novosDados.ano_fabricacao, novosDados.cor, novosDados.ar_condicionado, id]

    let [respostas] = await conection.query(comando, valores)
  
}

export async function filtrarNome(nome){

    const comando =
    `select * from carros1
     where nome like ?`

     let [registros] = await conection.query(comando, ['%' + nome + '%'])
     return registros;
}

export async function consultarId(id){

    const comando =
    `select * from carros1
     where id = ?`

    let [registros] = await conection.query(comando, [id])
    return registros[0];
}

export async function deletarCarros(id){

    const comando =
    `delete from carros1
     where id = ?`

    let [registros] = await conection.query(comando, [id])
}