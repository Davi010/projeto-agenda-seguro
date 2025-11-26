const express = require('express');
const routes = express.Router();
const homeController = require('./src/controllers/homeController');
const loginController = require('./src/controllers/loginController');
const contatoController = require('./src/controllers/contatoController');
const indexController = require('./src/controllers/indexController');
const { loginRequired } = require('./src/midlleware/homeMidlewarre');

routes.get('/', indexController.index);
routes.post('/', indexController.posta);
routes.get('/home', homeController.index);

routes.get('/login', loginController.index);
routes.post('/login/register', loginController.register);
routes.post('/login/logado', loginController.login);
routes.get('/login/logout', loginController.logout);

//rotas de contato
routes.get('/contato', loginRequired, contatoController.index);
routes.post('/contato/criado', loginRequired, contatoController.criado);
routes.get('/contato/edit/:id', loginRequired, contatoController.edit);
routes.post('/contato/edit/:id', loginRequired, contatoController.editUpdtate);
routes.get('/contato/delete/:id', loginRequired, contatoController.delete);

module.exports = routes;

