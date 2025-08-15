import * as carrosRepo from './carrosRepository.js';
import * as livrosRepo from './livrosRepository.js';
import * as motosRepo from './motosRepository.js';
import * as timesRepo from './timesRepository.js';
import * as tenisRepo from './tenisRepository.js';
import * as vendasRepo from './vendasRepository.js';
import * as produtoRepo from './produtoRepository.js';
import * as clienteRepo from './clienteRepository.js';
import * as alunoRepo from './alunoRepository.js';
import * as cursoRepo from './cursoRepository.js';

import express from 'express';
const api = express();
api.use(express.json());

// 1) CURSO
api.get('/curso', async (req, resp) => {
  let registros = await cursoRepo.listarCursos();
  resp.send(registros);
});

api.get('/curso/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await cursoRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/curso/:id', async (req, resp) => {
  let id = req.params.id;
  let registro = await cursoRepo.consultarId(id);
  resp.send(registro);
});

api.post('/curso', async (req, resp) => {
  let novoCurso = req.body;
  let id = await cursoRepo.inserirCurso(novoCurso);
  resp.send({ novoId: id });
});

api.put('/curso/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await cursoRepo.atualizarCurso(id, novosDados);
  resp.send({ id });
});

api.delete('/curso/:id', async (req, resp) => {
  let id = req.params.id;
  await cursoRepo.deletarCurso(id);
  resp.send();
});

// 2) ALUNO
api.get('/aluno', async (req, resp) => {
  let registros = await alunoRepo.listarAluno();
  resp.send(registros);
});

api.get('/aluno/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await alunoRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/aluno/:id', async (req, resp) => {
  let id = req.params.id;
  let registro = await alunoRepo.consultarId(id);
  resp.send(registro);
});

api.post('/aluno', async (req, resp) => {
  let novoAluno = req.body;
  let id = await alunoRepo.inserirAluno(novoAluno);
  resp.send({ novoId: id });
});

api.put('/aluno/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await alunoRepo.atualizarAluno(id, novosDados);
  resp.send({ id });
});

api.delete('/aluno/:id', async (req, resp) => {
  let id = req.params.id;
  await alunoRepo.deletarAluno(id);
  resp.send();
});

// 3) CLIENTE
api.get('/cliente', async (req, resp) => {
  let registros = await clienteRepo.listarClientes();
  resp.send(registros);
});

api.get('/cliente/filtraNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await clienteRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/cliente/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await clienteRepo.consultarId(id);
  resp.send(registros);
});

api.post('/cliente', async (req, resp) => {
  let novoCliente = req.body;
  let id = await clienteRepo.inserirClientes(novoCliente);
  resp.send({ novoId: id });
});

api.put('/cliente/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await clienteRepo.atualizarCliente(id, novosDados);
  resp.send({ id });
});

api.delete('/cliente/:id', async (req, resp) => {
  let id = req.params.id;
  await clienteRepo.deletarCliente(id);
  resp.send();
});

// 4) PRODUTO
api.get('/produto', async (req, resp) => {
  let registros = await produtoRepo.listarProdutos();
  resp.send(registros);
});

api.get('/produto/filtraNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await produtoRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/produto/:id', async (req, resp) => {
  let id = req.params.id;
  let registro = await produtoRepo.consultarId(id);
  resp.send(registro);
});

api.post('/produto', async (req, resp) => {
  let novoProduto = req.body;
  let id = await produtoRepo.inserirProdutos(novoProduto);
  resp.send({ novoId: id });
});

api.put('/produto/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await produtoRepo.atualizarProduto(id, novosDados);
  resp.send({ id });
});

api.delete('/produto/:id', async (req, resp) => {
  let id = req.params.id;
  await produtoRepo.deletarProduto(id);
  resp.send();
});

// 5) VENDAS
api.get('/venda', async (req, resp) => {
  let registro = await vendasRepo.listarVendas();
  resp.send(registro);
});

api.get('/venda/filtrarNome', async (req, resp) => {
  let venda = req.query.venda;
  let registros = await vendasRepo.filtrarVenda(venda);
  resp.send(registros);
});

api.get('/venda/:id', async (req, resp) => {
  let id = req.params.id;
  let registro = await vendasRepo.consultarId(id);
  resp.send(registro);
});

api.post('/venda', async (req, resp) => {
  let novaVenda = req.body;
  let id = await vendasRepo.inserirVendas(novaVenda);
  resp.send({ novoId: id });
});

api.put('/venda/:id', async (req, resp) => {
  let id = req.params.id;
  let novasVendas = req.body;
  await vendasRepo.atualizarVenda(id, novasVendas);
  resp.send({ id });
});

api.delete('/venda/:id', async (req, resp) => {
  let id = req.params.id;
  await vendasRepo.deletarVenda(id);
  resp.send();
});

// 6) TENIS
api.get('/tenis', async (req, resp) => {
  let registros = await tenisRepo.listarTenis();
  resp.send(registros);
});

api.get('/tenis/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await tenisRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/tenis/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await tenisRepo.consultarId(id);
  resp.send(registros);
});

api.post('/tenis', async (req, resp) => {
  let novoTenis = req.body;
  let id = await tenisRepo.inserirTenis(novoTenis);
  resp.send({ novoId: id });
});

api.put('/tenis/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await tenisRepo.atualizarTenis(id, novosDados);
  resp.send({ id });
});

api.delete('/tenis/:id', async (req, resp) => {
  let id = req.params.id;
  await tenisRepo.deletarTenis(id);
  resp.send();
});

// 7) TIMES
api.get('/times', async (req, resp) => {
  let registro = await timesRepo.listarTime();
  resp.send(registro);
});

api.get('/times/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await timesRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/times/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await timesRepo.consultarId(id);
  resp.send(registros);
});

api.post('/times', async (req, resp) => {
  let novoTime = req.body;
  let id = await timesRepo.inserirTime(novoTime);
  resp.send({ novoId: id });
});

api.put('/times/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await timesRepo.atualizarTimes(id, novosDados);
  resp.send({ id });
});

api.delete('/times/:id', async (req, resp) => {
  let id = req.params.id;
  await timesRepo.deletarTimes(id);
  resp.send();
});

// 8) MOTOS
api.get('/motos', async (req, resp) => {
  let registros = await motosRepo.listarMotos();
  resp.send(registros);
});

api.get('/motos/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await motosRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/motos/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await motosRepo.consultarId(id);
  resp.send(registros);
});

api.post('/motos', async (req, resp) => {
  let novaMoto = req.body;
  let id = await motosRepo.inserirMotos(novaMoto);
  resp.send({ novoId: id });
});

api.put('/motos/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await motosRepo.atualizarMotos(id, novosDados);
  resp.send({ id });
});

api.delete('/motos/:id', async (req, resp) => {
  let id = req.params.id;
  await motosRepo.deletarMoto(id);
  resp.send();
});

// 9) LIVROS
api.get('/livros', async (req, resp) => {
  let registros = await livrosRepo.listarLivros();
  resp.send(registros);
});

api.get('/livros/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await livrosRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/livros/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await livrosRepo.consultarId(id);
  resp.send(registros);
});

api.post('/livros', async (req, resp) => {
  let novoLivro = req.body;
  let id = await livrosRepo.inserirLivros(novoLivro);
  resp.send({ novoId: id });
});

api.put('/livros/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await livrosRepo.atualizarLivros(id, novosDados);
  resp.send({ id });
});

api.delete('/livros/:id', async (req, resp) => {
  let id = req.params.id;
  await livrosRepo.deletarLivros(id);
  resp.send();
});

// 10) CARROS
api.get('/carros', async (req, resp) => {
  let registros = await carrosRepo.listarCarros();
  resp.send(registros);
});

api.get('/carros/filtrarNome', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await carrosRepo.filtrarNome(nome);
  resp.send(registros);
});

api.get('/carros/:id', async (req, resp) => {
  let id = req.params.id;
  let registros = await carrosRepo.consultarId(id);
  resp.send(registros);
});

api.post('/carros', async (req, resp) => {
  let novoCarro = req.body;
  let id = await carrosRepo.inserirCarros(novoCarro);
  resp.send({ novoId: id });
});

api.put('/carros/:id', async (req, resp) => {
  let id = req.params.id;
  let novosDados = req.body;
  await carrosRepo.atualizarCarros(id, novosDados);
  resp.send({ id });
});

api.delete('/carros/:id', async (req, resp) => {
  let id = req.params.id;
  await carrosRepo.deletarCarros(id);
  resp.send();
});

api.listen(5010, () => console.log('..: API subiu com sucesso'));
