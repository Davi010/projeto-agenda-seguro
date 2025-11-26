// const HomeModel = require('../models/homeModel');

// HomeModel.create({
//     nome: 'Larapio',
//     idade: 40
// }).then((schema) => console.log(schema))
// .catch((e) => console.log(e));
const Contato = require('../models/contatoModel');

exports.index = (async function (req, res){
    try {
        const contatos = await Contato.buscaContatos();
        return res.render('home', { contatos });
    } catch (e) {
        console.log(e);
        return res.render('404');
    }







    // req.session.usuario = {nome: 'abuh', logado: true};//Ficará salvo no seu banco de dados por 7 dias depois de executado pode apagar o comando como definido no sessionOptions
    // // console.log(req.session.usuario);
    // req.flash('Erros', 'Tem algo errado');//Aparece na execução e depois some e não fica armazenada
    // res.render('index', {
    //     titulo: '<span style="color:red">asds</span>ABRABADABRA',
    //     //numeros: [1, 2, 3, 4, 5]
    // });
    // return; //MANDA PARA UMA ROTA ESPECIFICA diferente do midleware
})

exports.posta = ((req, res) => {
    res.send(req.body.nome);
    console.log(req.body);
})