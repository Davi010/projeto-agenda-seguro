const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');

const LoginSchema = new mongoose.Schema({
    email: {type: String, required: true},
    senha: {type: String, required: true},
})

const LoginModel = mongoose.model('Login', LoginSchema);

class Login{
    constructor(body){
        this.body = body;
        this.errors = [];
        this.user = null;
    }

    async register(){
        this.valida();
        if(this.errors.length > 0) return;

        await this.userExist();

        if(this.errors.length > 0) return;

        const salt = bcrypt.genSaltSync();
        this.body.senha = bcrypt.hashSync(this.body.senha, salt);

        this.user = await LoginModel.create(this.body);
       
        
    }

    async userExist(){
        const user = await LoginModel.findOne({email: this.body.email});

        if(user){
           return this.errors.push('Usuário já existe');
        }

    }

    async login(){
        this.valida();
        if(this.errors.length > 0){
            return;
        }
        this.user = await LoginModel.findOne({ email: this.body.email });
        
        if(!this.user){
            this.errors.push('Usuário não existe, crie uma conta');
            return;
        }

        if(!bcrypt.compareSync(this.body.senha, this.user.senha)){
            this.errors.push('Senha incorreta');
            this.user = null;
            return;
        }
    }

    valida(){
        this.cleanUp();
        //Valida email
        if(!validator.isEmail(this.body.email)){
            this.errors.push('Email inválido');
        };
        //Valida senha
        if(this.body.senha.length < 3 || this.body.senha.length > 50){
            this.errors.push('Senha inválida meu chapa');
        };
    }

    cleanUp(){
        if (typeof this.body !== 'object') {
        this.body = {};
        }
        console.log(this.body);

        this.body = {
            email: this.body.email || '',
            senha: this.body.senha || ''
        };
    }
}

module.exports = Login;