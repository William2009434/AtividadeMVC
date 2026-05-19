import express from 'express';
import controllerRaiz from '../controller/controllerRoot.js';
import controllerUsuario from '../controller/controllerUsuario.js';
import controllerProduto from '../controller/controllerProduto.js';
const express = require('express');
const colaboradorController = require('../controllers/colaboradorController');
const router = express.Router();

//rota raiz
router.get('/', controllerRaiz.raiz);

//rotas do usuário
router.post('/usuario', controllerUsuario.cadastrar);
router.post('/login', controllerUsuario.login);
router.post('/cadastrar',controllerUsuario.login);
router.post('/produto',controllerProduto.cadastrar);
router.post('/produto',controllerProduto.pesquisarProduto);
router.get('/produto',controllerProduto.listar);
router.put('/produtos/:id',controllerProduto.atualizar);
router.delete('/produtos/:id',controllerProduto.deletar);
router.post('/colaborador/:id',controllerProduto.cadastrar);

export default router;





