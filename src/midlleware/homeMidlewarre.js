
exports.homeMidlewarre = (req, res, next) => {
    res.locals.errors = req.flash('errors');
    res.locals.sucess = req.flash('sucess');
    res.locals.user = req.session.user;
    next();
}

exports.checkCsrfToken = (err, req, res, next) =>{
    if(err){
        return res.render('404');
    }
    next();
}

exports.csrfMidleware = (req, res, next) => {
    res.locals.csrfToken = req.csrfToken();
    next();
}

exports.loginRequired = function(req, res, next){
    if(!req.session.user){
        req.flash('errors', 'Você precisa estar logado');
        return req.session.save(function(){
            return res.redirect('/login');
        });
    }

    next();
}
