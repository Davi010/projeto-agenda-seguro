require('dotenv').config();
const express = require('express');
const app = express();
const routes = require('./route');
const mongoose = require('mongoose');
const path = require('path');
const { homeMidlewarre, checkCsrfToken, csrfMidleware } = require('./src/midlleware/homeMidlewarre');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const flash = require('connect-flash');
const csrf = require('csurf');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect(process.env.CONNECTIONSTRING)
  .then(() => {
    console.log('✅ Conectado ao Banco de Dados');

    const store = new MongoDBStore({
      uri: process.env.CONNECTIONSTRING,
      collection: 'sessions',
    });

    const sessionOptions = session({
      secret: 'abc123',
      store,
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true,
      },
    });

    // 🔹 ORDEM CORRETA DOS MIDDLEWARES 🔹
    app.use(sessionOptions);
    app.use(flash());

    // ✅ Ativa proteção CSRF antes das rotas
    app.use(csrf());

    // ✅ Middlewares que dependem do csrf vêm agora
    app.use(checkCsrfToken);
    app.use(csrfMidleware);
    app.use(homeMidlewarre);

    // Configuração de views
    app.set('views', path.resolve(__dirname, 'src', 'views'));
    app.set('view engine', 'ejs');
    
    // ✅ Agora sim vêm as rotas
    app.use(routes);


    // Inicia o servidor
    app.listen(3003, () => {
      console.log('🚀 Servidor rodando em http://localhost:3003');
    });
  })
  .catch((e) => console.error('❌ Erro ao conectar ao banco:', e));
