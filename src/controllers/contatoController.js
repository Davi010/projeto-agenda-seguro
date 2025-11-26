const Contato = require('../models/contatoModel');

exports.index = function(req, res) {
    if (!req.session.user) {
        req.flash('errors', 'Você precisa fazer login meu chapa');
        return req.session.save(() => res.redirect('/login'));
    }

    return res.render('contato', { contato: {} });
};


exports.edit = async function(req, res) {
    if (!req.params.id) return res.render('404');

    const contato = await Contato.buscaId(req.params.id);

    if (!contato) return res.render('404');

    return res.render('contato-edit', { contato });
};


exports.criado = async function(req, res) {
    try {
        const contato = new Contato(req.body);
        await contato.cria();

        if (contato.errors.length > 0) {
            req.flash('errors', contato.errors);
            return req.session.save(() => res.redirect('/contato'));
        }

        req.flash('sucess', 'Contato cadastrado com sucesso');
        return req.session.save(() =>
            res.redirect(`/contato/edit/${contato.contato._id}`)
        );

    } catch (e) {
        console.log(e);
        return res.render('404');
    }
};


exports.editUpdtate = async function(req, res) {
    try {
        if (!req.params.id) return res.render('404');

        const contato = new Contato(req.body);

        if (contato.errors.length > 0) {
            req.flash('errors', contato.errors);
            return req.session.save(() => res.redirect('back'));
        }

        await contato.edita(req.params.id);

        req.flash('sucess', 'Contato editado com sucesso');
        return req.session.save(() =>
            res.redirect(`/contato/edit/${contato.contato.id}`)
        );

    } catch (e) {
        console.log(e);
        return res.render('404');
    }
};


exports.delete = async function(req, res) {
    if (!req.params.id) return res.render('404');

    const contato = await Contato.delete(req.params.id);
    if (!contato) return res.render('404');

    req.flash('sucess', 'Contato apagado com sucesso');
    return req.session.save(() => res.redirect('/home'));
};
